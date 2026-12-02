import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '拍面 PaiMian | 台灣羽球裝備與智慧選拍',
  description:
    '專為台灣羽球愛好者打造的裝備探索與智慧選拍平台。1 分鐘問卷找出適合你打法與預算的球拍、跨品牌規格量化比較與羽球線搭配建議。',
  openGraph: {
    title: '拍面 PaiMian | 台灣羽球裝備與智慧選拍',
    description:
      '下一支球拍，從了解自己開始。涵蓋 Yonex、VICTOR、Li-Ning、Fleet 等主力球拍量化評分、世代規格拆解與智慧選拍。',
    siteName: '拍面 PaiMian',
    locale: 'zh_TW',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant-TW">
      <body className="antialiased bg-[#F6F7F5] text-[#18201D] selection:bg-[#16382B] selection:text-white">
        {children}
      </body>
    </html>
  );
}