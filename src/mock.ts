import { ICategory } from "./pages/contacts/contacts";

export interface IApp {
  sessid: string;
  contactsData: Record<string, ICategory[]>;
  lang: string;
  newsListUrl: string;
  casesListUrl: string;
  recaptchaKey: string;
}

export const MOCK_APP: IApp = {
  sessid: "",
  contactsData: {
    office: [
      {
        coordinates: [55.778355, 37.623375],
        subtitle: "Головной офис",
        address: "Олимпийский пр., 14",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        phone2: "+7 (941) 900 00-00",
        countryCode: "Russia",
        countryLabel: "Россия",
        cityCode: "Moscow",
        cityLabel: "Москва",
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        isMainOffice: true,
        email: "email@mail.ru",
        sort: 100,
      },

      {
        coordinates: [53.34262065831155, 83.77855997982866],
        subtitle: "Логистические услуги",
        address: "Олимпийский пр., 14",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        phone2: "+7 (941) 900 00-00",
        countryCode: "Russia",
        countryLabel: "Россия",
        cityCode: "Barnaul",
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        cityLabel: "Барнаул",
        email: "email@mail.ru",
        sort: 200,
      },
      {
        coordinates: [53.953426624095385, 27.67803216931109],
        subtitle: "Логистические услуги",
        address: "Олимпийский пр., 14",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        phone2: "+7 (941) 900 00-00",
        countryCode: "Belarus",
        countryLabel: "Беларусь",
        cityCode: "Minsk",
        cityLabel: "Минск",
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        isMainOffice: true,
        email: "email@mail.ru",
        sort: 300,
      },
      {
        coordinates: [43.264052, 76.939833],
        subtitle: "Логистические услуги",
        address: "просп. Абылай хана, 53",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        phone2: "+7 (941) 900 00-00",
        countryCode: "Kazakhstan",
        countryLabel: "Казахстан",
        cityCode: "Almaty",
        cityLabel: "Алматы",
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        isMainOffice: true,
        email: "email@mail.ru",
        sort: 400,
      },
      {
        coordinates: [24.669599, 54.762263],
        subtitle: "Логистические услуги",
        address: "Аль-Самха 910",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        phone2: "+7 (941) 900 00-00",
        countryCode: "United Arab Emirates",
        countryLabel: "ОАЭ",
        cityCode: "Abu Dhabi",
        cityLabel: "Абу-Даби",
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        isMainOffice: true,
        email: "email@mail.ru",
        sort: 500,
      },
    ],
    storage: [
      {
        coordinates: [55.75522, 37.61456],
        subtitle: "Склад",
        address: "Олимпийский пр., 14",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        phone2: "+7 (941) 900 00-00",
        countryCode: "Russia",
        countryLabel: "Россия",
        cityCode: "Moscow",
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        cityLabel: "Москва",
        email: null,
        sort: 100,
      },
      {
        coordinates: [53.65337607059654, 27.478117999999973],
        subtitle: "Склад",
        address: "Олимпийский пр., 14",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        phone2: "+7 (941) 900 00-00",
        countryCode: "Belarus",
        countryLabel: "Беларусь",
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        cityCode: "Minsk",
        cityLabel: "Минск",
        email: null,
        sort: 200,
      },
      {
        coordinates: [53.9168, 30.3449],
        subtitle: "Склад",
        address: "Олимпийский пр., 14",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        countryCode: "Belarus",
        countryLabel: "Беларусь",
        cityCode: "Mogilev",
        cityLabel: "Могилев",
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        email: null,
        sort: 300,
      },

      {
        coordinates: [43.1056, 131.874],
        subtitle: "Склад",
        address: "Олимпийский пр., 14",
        schedule: "Часы работы: пн-пт 09:00 – 18:00",
        phone: "+7 (941) 953 94-23",
        countryCode: "Russia",
        countryLabel: "Россия",
        cityCode: "Vladivostok",
        cityLabel: "Владивосток",
        isMainOffice: false,
        iconCard: "/icons/contactPin.svg",
        iconMap: "/icons/ymapPin2.svg",
        email: null,
        sort: 400,
      },
    ],
  },
  lang: "ru",
  newsListUrl: "https://jsonplaceholder.typicode.com/todos",
  casesListUrl: "https://jsonplaceholder.typicode.com/todos",
  recaptchaKey: "ysc1_N776Fns3TAzamOaohdQ9B8g6f3YhoQlcETCW6lE0070055b8",
};

export enum EKeysTranslateHardText {
  MEGABYTE = "megabyte",
  CONTACT_EMPTY_LIST = "contactEmptyList",
  SELECT_OPTION_ALL_LABEL = "selectOptionAllLabel",
  ERROR_REQUIRED_VALUE = "errorRequiredValue",
  ERROR_PHONE = "errorPhone",
  ERROR_EMAIL = "errorEmail",
  ERROR_CONSENT = "errorConsent",
  ERROR_FILES = "errorFiles",
  POPUP_RESULT_TEXT_REQUEST = "popupResultTextRequest",
  POPUP_RESULT_TEXT_INVITE = "popupResultTextInvite",
  POPUP_RESULT_TEXT_RESPONSE = "popupResultTextResponse",
  POPUP_RESULT_TEXT_FORM = "popupResultTextForm",
  POPUP_RESULT_TEXT_ERROR = "popupResultTextError",
  BUTTON_LIST_TITLE = "buttonListTitle",
  BUTTON_MORE_TITLE = "buttonMoreTitle",
}
export interface ITranslateHardText {
  [EKeysTranslateHardText.MEGABYTE]: string;
  [EKeysTranslateHardText.CONTACT_EMPTY_LIST]: string;
  [EKeysTranslateHardText.SELECT_OPTION_ALL_LABEL]: string;
  [EKeysTranslateHardText.ERROR_REQUIRED_VALUE]: string;
  [EKeysTranslateHardText.ERROR_PHONE]: string;
  [EKeysTranslateHardText.ERROR_EMAIL]: string;
  [EKeysTranslateHardText.ERROR_CONSENT]: string;
  [EKeysTranslateHardText.ERROR_FILES]: string;
  [EKeysTranslateHardText.POPUP_RESULT_TEXT_REQUEST]: string;
  [EKeysTranslateHardText.POPUP_RESULT_TEXT_INVITE]: string;
  [EKeysTranslateHardText.POPUP_RESULT_TEXT_RESPONSE]: string;
  [EKeysTranslateHardText.POPUP_RESULT_TEXT_FORM]: string;
  [EKeysTranslateHardText.POPUP_RESULT_TEXT_ERROR]: string;
  [EKeysTranslateHardText.BUTTON_LIST_TITLE]: string;
  [EKeysTranslateHardText.BUTTON_MORE_TITLE]: string;
}

export type TLangContent = Record<string, ITranslateHardText>;
export const REAL_LANG_CONTENT: TLangContent = {
  en: {
    megabyte: "mb",
    contactEmptyList: "No data available for selected filters",
    selectOptionAllLabel: "All",
    errorRequiredValue: "Required field",
    errorPhone: "Please enter a correct phone number",
    errorEmail: "Invalid address format",
    errorConsent: "Please confirm your consent",
    errorFiles: "Maximum number of files to upload - 3",
    popupResultTextRequest: "Your request has been sent successfully",
    popupResultTextInvite: "Your invitation has been sent successfully",
    popupResultTextResponse: "Your response has been sent successfully",
    popupResultTextForm: "Your application has been successfully sent",
    popupResultTextError: "Error sending",
    buttonListTitle: "Service / industry",
    buttonMoreTitle: "More",
  },
  ru: {
    megabyte: "мб",
    contactEmptyList: "Нет данных по выбранным фильтрам",
    selectOptionAllLabel: "Все",
    errorRequiredValue: "Поле обязательно для заполнения",
    errorPhone: "Укажите корректный номер телефона",
    errorEmail: "Неверный формат адреса",
    errorConsent: "Пожалуйста, подтвердите ваше согласие",
    errorFiles: "Максимальное количество файлов для загрузки - 3",
    popupResultTextRequest: "Ваше запрос успешно отправлен",
    popupResultTextInvite: "Ваше приглашение успешно отправлено",
    popupResultTextResponse: "Ваш отклик успешно отправлен",
    popupResultTextForm: "Ваша анкета успешно отправлена",
    popupResultTextError: "Ошибка при отправке",
    buttonListTitle: "Услуга / отрасль",
    buttonMoreTitle: "Еще",
  },
};
