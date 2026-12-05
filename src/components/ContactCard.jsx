import { Phone, MessageSquare, Pencil, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { buildTelUri } from '../utils/privacyUtils';

export default function ContactCard({ contact, onEdit, onDelete, onPrepareSms }) {
  const { t } = useLanguage();
  const { autoCalling, requestCall } = useSettings();
  const isDemo = Boolean(contact.isDemo);
  const telHref = buildTelUri(contact.phone);

  return (
    <article
      className={`rounded-2xl border p-4 space-y-3 ${
        isDemo
          ? 'bg-[#FAF8F5] border-dashed border-[#D1C9BA]'
          : 'bg-white border-[#E5E0D5] shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-[#1F2937]">{contact.name}</h3>
            {isDemo && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#1F2937]">
                {t('contacts.demoBadge')}
              </span>
            )}
          </div>
          <p className="text-xs font-medium text-[#2D6A4F] mt-0.5">
            {t(`contacts.relationships.${contact.relationship}`)}
          </p>
          <p className="text-sm font-mono text-[#374151] mt-1">{contact.phone}</p>
        </div>

        {!isDemo && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(contact)}
              aria-label={`${t('app.edit')} ${contact.name}`}
              className="min-h-12 min-w-12 rounded-xl hover:bg-[#F3EFE8] text-[#374151] inline-flex items-center justify-center cursor-pointer"
            >
              <Pencil className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onDelete(contact.id)}
              aria-label={`${t('app.delete')} ${contact.name}`}
              className="min-h-12 min-w-12 rounded-xl hover:bg-[#FDE8E5] text-[#C0392B] inline-flex items-center justify-center cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        {autoCalling ? (
          <a
            href={telHref || '#'}
            className="min-h-12 px-4 rounded-full bg-[#244D3B] hover:bg-[#1B4332] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{t('contacts.call')}</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() =>
              requestCall({
                name: contact.name,
                phone: contact.phone,
                isDemo,
              })
            }
            className="min-h-12 px-4 rounded-full bg-[#244D3B] hover:bg-[#1B4332] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{t('contacts.call')}</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => onPrepareSms(contact)}
          className="min-h-12 px-4 rounded-full border border-[#CFE3D2] bg-[#EDF5EE] hover:bg-[#DFEDE1] text-[#1B4332] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>{t('contacts.sendSms')}</span>
        </button>
      </div>
    </article>
  );
}
