import "./google-name.css";
import "./globals.css";
const originalMetadata = {"title": "Lond enika｜埼玉・大宮", "description": "大宮駅東口から徒歩5分。顔まわりや前髪のデザイン、レイヤー、ショート・ウルフ、髪質改善まで。毎日の扱いやすさと、一人ひとりのなりたい印象を相談できるヘアサロンです。", "alternates": {"canonical": "https://lond-enika.vercel.app/"}, "openGraph": {"title": "Lond enika｜埼玉・大宮", "description": "大宮駅東口から徒歩5分。顔まわりや前髪のデザイン、レイヤー、ショート・ウルフ、髪質改善まで。毎日の扱いやすさと、一人ひとりのなりたい印象を相談できるヘアサロンです。", "url": "https://lond-enika.vercel.app/", "locale": "ja_JP", "type": "website", "images": ["https://lond-enika.vercel.app/images/refresh-hero.jpg"]}, "twitter": {"card": "summary_large_image", "title": "Lond enika｜埼玉・大宮", "description": "大宮駅東口から徒歩5分。顔まわりや前髪のデザイン、レイヤー、ショート・ウルフ、髪質改善まで。毎日の扱いやすさと、一人ひとりのなりたい印象を相談できるヘアサロンです。"}};
export default function Layout({children}){return <html lang="ja"><body>{children}</body></html>}

export const metadata = {...originalMetadata, title:"Lond enika｜大宮 美容室", openGraph:{...originalMetadata.openGraph,title:"Lond enika｜大宮 美容室"},twitter:{...originalMetadata.twitter,title:"Lond enika｜大宮 美容室"}};
