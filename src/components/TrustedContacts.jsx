import { useState } from 'react';
import { Plus, ArrowLeft, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DEMO_CONTACTS } from '../data/demoContacts';
import ContactCard from './ContactCard';
import SmsPreview from './SmsPreview';

export default function TrustedContacts({ contacts, setContacts, onBack }) {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('family');
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [smsTarget, setSmsTarget] = useState(null);

  const resetForm = () => {
    setName('');
    setPhone('');
    setRelationship('family');
    setEditingId(null);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const digitsOnly = cleanPhone.replace(/\D/g, '');

    if (!cleanName || digitsOnly.length < 3) {
      setError(t('contacts.validationError'));
      return;
    }

    if (editingId) {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === editingId
            ? { ...c, name: cleanName, phone: cleanPhone, relationship }
            : c
        )
      );
    } else {
      const newContact = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name: cleanName,
        phone: cleanPhone,
        relationship,
        isDemo: false,
      };
      setContacts((prev) => [...prev, newContact]);
    }
    resetForm();
  };

  const handleEdit = (contact) => {
    setEditingId(contact.id);
    setName(contact.name);
    setPhone(contact.phone);
    setRelationship(contact.relationship);
    setError('');
  };

  const handleDelete = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    if (editingId === id) {
      resetForm();
    }
  };

  if (smsTarget) {
    return <SmsPreview contact={smsTarget} onClose={() => setSmsTarget(null)} />;
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <button
          type="button"
          onClick={onBack}
          className="min-h-12 px-3 -ml-3 rounded-xl hover:bg-[#F3EFE8] text-sm font-medium text-[#1F2937] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('app.back')}</span>
        </button>
        <h1 className="text-2xl font-bold text-[#1B4332]">{t('contacts.title')}</h1>
        <p className="text-sm text-[#4B5563]">{t('contacts.subtitle')}</p>
      </header>

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white border border-[#E5E0D5] rounded-2xl shadow-sm p-5 space-y-4"
      >
        <h2 className="text-base font-bold text-[#1F2937]">
          {editingId ? t('contacts.editTitle') : t('contacts.addTitle')}
        </h2>

        {error && (
          <p role="alert" className="text-xs font-semibold text-[#C0392B] bg-[#FDE8E5] p-3 rounded-xl">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#1F2937] mb-1">
            {t('contacts.nameLabel')}
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('contacts.namePlaceholder')}
            className="w-full min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] text-sm"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#1F2937] mb-1">
            {t('contacts.phoneLabel')}
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('contacts.phonePlaceholder')}
            className="w-full min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] text-sm font-mono"
          />
        </div>

        <div>
          <label htmlFor="contact-rel" className="block text-sm font-medium text-[#1F2937] mb-1">
            {t('contacts.relationshipLabel')}
          </label>
          <select
            id="contact-rel"
            value={relationship}
            onChange={(e) => setRelationship(e.target.value)}
            className="w-full min-h-12 px-3 rounded-xl border border-[#D1C9BA] bg-[#FAF8F5] text-sm"
          >
            <option value="family">{t('contacts.relationships.family')}</option>
            <option value="friend">{t('contacts.relationships.friend')}</option>
            <option value="other">{t('contacts.relationships.other')}</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 min-h-12 px-4 rounded-xl bg-[#1B4332] hover:bg-[#2D6A4F] text-[#FAF8F5] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{editingId ? t('contacts.saveChanges') : t('contacts.addButton')}</span>
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="min-h-12 px-4 rounded-xl border border-[#D1C9BA] bg-white hover:bg-[#F3EFE8] text-sm font-semibold cursor-pointer"
            >
              {t('app.cancel')}
            </button>
          )}
        </div>
      </form>

      {/* User-entered contacts (Session Memory Only) */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#1F2937]">{t('contacts.yourContactsHeading')}</h2>
        {contacts.length === 0 ? (
          <p className="text-sm text-[#4B5563] bg-white border border-[#E5E0D5] rounded-2xl p-4">
            {t('contacts.emptyState')}
          </p>
        ) : (
          <div className="space-y-3">
            {contacts.map((c) => (
              <ContactCard
                key={c.id}
                contact={c}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onPrepareSms={(target) => setSmsTarget(target)}
              />
            ))}
          </div>
        )}

        <div className="flex items-start gap-2 text-xs text-[#4B5563] bg-[#F3EFE8] p-3 rounded-xl leading-relaxed">
          <Info className="w-4 h-4 shrink-0 text-[#1B4332] mt-0.5" aria-hidden="true" />
          <div>
            <p>{t('contacts.callNotice')}</p>
            <p className="mt-1">{t('app.historyNotice')}</p>
          </div>
        </div>
      </section>

      {/* Strictly Separate Demo Contacts */}
      <section className="space-y-3 pt-2 border-t border-[#E5E0D5]">
        <div>
          <h2 className="text-sm font-bold text-[#374151]">{t('contacts.demoContactsHeading')}</h2>
          <p className="text-xs text-[#6B7280] mt-0.5">{t('contacts.demoContactsNote')}</p>
        </div>
        <div className="space-y-3">
          {DEMO_CONTACTS.map((demo) => (
            <ContactCard
              key={demo.id}
              contact={demo}
              onPrepareSms={(target) => setSmsTarget(target)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
