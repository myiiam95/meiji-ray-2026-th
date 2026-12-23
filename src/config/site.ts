export const siteConfig = {
  name: "Meiji Ray 2026",
  description: "เว็บแอปพลิเคชันภาษาไทยที่แก้ไขง่าย ลื่นไหล และทันสมัย",
  nav: [
    { label: "จุดเด่น", href: "#features" },
    { label: "เริ่มต้นใช้งาน", href: "#get-started" },
  ],
  hero: {
    badge: "Next.js + TypeScript + Tailwind CSS",
    title: "สร้างเว็บที่ลื่นไหล รวดเร็ว และแก้ไขได้ง่ายในที่เดียว",
    subtitle:
      "โครงสร้างโปรเจคภาษาไทยที่แยกข้อมูลออกจากหน้าตาเว็บอย่างชัดเจน คุณสามารถแก้ไขข้อความทั้งหมดได้จากไฟล์ src/config/site.ts เพียงไฟล์เดียว",
    primaryCta: { label: "สำรวจจุดเด่น", href: "#features" },
    secondaryCta: { label: "คู่มือ Next.js", href: "https://nextjs.org/docs" },
  },
  features: [
    {
      title: "แก้ไขง่ายในไฟล์เดียว",
      description:
        "รวมข้อความ เมนู และเนื้อหาทั้งหมดไว้ที่ src/config/site.ts ไม่ต้องไล่แก้โค้ดหลายไฟล์",
    },
    {
      title: "ลื่นไหลด้วย App Router",
      description:
        "ใช้ Next.js App Router รุ่นล่าสุด โหลดหน้าเว็บเร็ว รองรับ Server Components เต็มรูปแบบ",
    },
    {
      title: "ดีไซน์ทันสมัย",
      description:
        "ตกแต่งด้วย Tailwind CSS รองรับ Dark Mode และหน้าจอมือถืออัตโนมัติ",
    },
  ],
  footer: "© 2026 Meiji Ray 2026 — พัฒนาด้วย Next.js",
} as const;
