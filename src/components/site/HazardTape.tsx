import { useI18n } from '../../i18n/useI18n';

const WORDS = {
  th: ['คอนกรีต', 'เหล็กข้ออ้อย', 'ไม้แบบ', 'ปูนซีเมนต์', 'ทรายหยาบ', 'หิน 3/4"', 'รถโม่', 'ปั๊มคอนกรีต', 'นั่งร้านเหล็ก', 'นั่งร้านไม้ไผ่', 'วิศวกร', 'ช่างปูน', 'ช่างไม้', 'ช่างเหล็ก', 'โฟร์แมน', 'เจ้าของบ้าน', 'บ้านเดี่ยว', 'บ้านหรู', 'คอนโด', 'คอนโดหรู', 'รีโนเวท', 'เทพื้น', 'ถอดแบบ', 'ส่งมอบงาน'],
  en: ['CONCRETE', 'REBAR', 'FORMWORK', 'CEMENT', 'SAND', 'STONE 3/4"', 'MIXER TRUCK', 'CONCRETE PUMP', 'STEEL SCAFFOLD', 'BAMBOO SCAFFOLD', 'ENGINEER', 'MASON', 'CARPENTER', 'STEEL FIXER', 'FOREMAN', 'OWNER', 'HOUSE', 'LUXURY VILLA', 'CONDO', 'LUXURY CONDO', 'RENOVATION', 'SLAB POUR', 'TAKEOFF', 'HANDOVER'],
};

/** Decorative hazard tape that scrolls construction words under the top bar. */
export function HazardTape() {
  const { lang } = useI18n();
  const words = WORDS[lang === 'en' ? 'en' : 'th'];
  const row = words.map((w, i) => <span key={i}>{w}</span>);
  return (
    <div className="hazard-tape" aria-hidden="true">
      <div className="hazard-tape__rail">
        {row}
        {row}
      </div>
    </div>
  );
}
