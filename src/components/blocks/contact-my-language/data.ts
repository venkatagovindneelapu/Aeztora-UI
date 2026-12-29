export type Language = {
  id: string
  /** The code for the `lang` attribute, so a screen reader speaks it properly. */
  lang: string
  rtl?: boolean
  hello: string
  name: string
  who: string
  line: string
  days: string
  labels: { call: string; write: string; note: string; days: string }
  phone: string
}

export const languages: Language[] = [
  { id: "en", lang: "en", hello: "Hello", name: "English", who: "Owen Hartley", line: "Rent, repairs, or a letter you do not understand. Bring it along, we read it together.", days: "Monday to Friday, 9 to 17", labels: { call: "Call Owen", write: "Write in English", note: "It costs nothing.", days: "When" }, phone: "0113 496 0101" },
  { id: "fr", lang: "fr", hello: "Bonjour", name: "Français", who: "Camille Aubert", line: "Le loyer, les réparations, ou une lettre difficile à comprendre. Apportez-la, nous la lisons ensemble.", days: "Lundi et mercredi, 9 h à 13 h", labels: { call: "Appeler Camille", write: "Écrire en français", note: "C'est gratuit.", days: "Quand" }, phone: "0113 496 0102" },
  { id: "tr", lang: "tr", hello: "Merhaba", name: "Türkçe", who: "Esra Yalman", line: "Kira, tamirat ya da anlamadığınız bir mektup. Getirin, birlikte okuyalım.", days: "Salı ve perşembe, 10.00 - 16.00", labels: { call: "Esra'yı arayın", write: "Türkçe yazın", note: "Ücretsizdir.", days: "Ne zaman" }, phone: "0113 496 0103" },
  { id: "pl", lang: "pl", hello: "Cześć", name: "Polski", who: "Ewa Zielny", line: "Czynsz, naprawy albo list, którego nie rozumiesz. Przynieś go, przeczytamy razem.", days: "Od poniedziałku do środy, 8 do 14", labels: { call: "Zadzwoń do Ewy", write: "Napisz po polsku", note: "To nic nie kosztuje.", days: "Kiedy" }, phone: "0113 496 0104" },
  { id: "uk", lang: "uk", hello: "Привіт", name: "Українська", who: "Mila Hrynko", line: "Оренда, ремонт або лист, якого ви не розумієте. Принесіть його, прочитаємо разом.", days: "Щодня, крім середи, з 9 до 13", labels: { call: "Подзвонити Мілі", write: "Написати українською", note: "Це безкоштовно.", days: "Коли" }, phone: "0113 496 0105" },
  { id: "pt", lang: "pt", hello: "Olá", name: "Português", who: "Beatriz Faro", line: "A renda, as reparações ou uma carta que não entende. Traga-a, lemos juntos.", days: "Terça e sexta, das 12h às 18h", labels: { call: "Ligar à Beatriz", write: "Escrever em português", note: "É grátis.", days: "Quando" }, phone: "0113 496 0106" },
  { id: "ar", lang: "ar", rtl: true, hello: "مرحبا", name: "العربية", who: "Nadia Samman", line: "الإيجار أو الإصلاحات أو رسالة لا تفهمها. أحضرها معك لنقرأها معًا.", days: "الاثنين والخميس، من 10 إلى 15", labels: { call: "اتصل بنادية", write: "اكتب بالعربية", note: "الخدمة مجانية.", days: "متى" }, phone: "0113 496 0107" },
  { id: "nl", lang: "nl", hello: "Goedendag", name: "Nederlands", who: "Femke Oost", line: "De huur, een reparatie of een brief die u niet begrijpt. Neem hem mee, dan lezen we hem samen.", days: "Woensdag, 9 tot 12 uur", labels: { call: "Bel Femke", write: "Schrijf in het Nederlands", note: "Het kost niets.", days: "Wanneer" }, phone: "0113 496 0108" },
]
