// import { useTranslation } from "react-i18next";
import * as Yup from "yup";

const useValidator = () => {
  // const { t } = useTranslation();
  return {
    mobile: Yup.string().required(`شماره موبایل اجباری است.`),
    // .matches(/^(?=09)\d{11}$/, "شماره موبایل صحیح نمی باشد"),
    // .min(8, "شماره موبایل صحیح نمی باشد"),

    otp: Yup.string()
      .required(`کد یکبار مصرف اجباری می‌باشد.`)
      .matches("^[\u0600-\u06FFs0-9]{6}$", "کد یکبار مصرف باید شش رقم باشد."),
    currentPassword: Yup.string().required(""),

    password: Yup.string().required(`رمز عبور اجباری است.`),
    passwordConfirmation: Yup.string().oneOf(
      [Yup.ref("password"), null],
      `تکرار رمز عبور با رمز عبور باید یکسان باشد.`
    ),
    firstName: Yup.string()
      .required(`نام اجباری است.`)
      .matches(/^[آ-یء\s]+$/, "باید فارسی وارد شود"),
    lastName: Yup.string()
      .required(`فیلد اجباری است`)
      .matches(/^[آ-یء\s]+$/, "باید فارسی وارد شود"),
    name: Yup.string()
      .required(`نام خانوادگی اجباری است.`)
      .matches(/^[آ-یء\s]+$/, "باید فارسی وارد شود"),

    email: Yup.string()
      .email("فرمت پست الکترونیک اشتباه است.")
      .required("وارد کردن پست الکترونیک اجباری است.")
      .nullable(true),
    organization: Yup.string().required("وارد کردن کد سازمان اجباری است"),
    referral: Yup.string().required(`وارد کردن کد معرف اجباری است`),
    phoneNumber: Yup.string().required(`رمز عبور اجباری است.`),
    phone: Yup.number()
      .required(`رمز عبور اجباری است.`)
      .typeError("شماره تلفن را به صورت عدد انگلیسی وارد کنید."),
    province: Yup.string()
      .required("وارد کردن استان اجباری است")
      .nullable(true),
    city: Yup.string().required("وارد کردن شهر اجباری است").nullable(true),
    address: Yup.string().required("وارد کردن آدرس اجباری است").nullable(true),
    subject: Yup.string().required(`موضوع اجباری است.`),
    message: Yup.string().required(`متن پیام اجباری است.`),
    description: Yup.string().required(`متن پیام اجباری است.`),
    postalcode: Yup.string().required("وارد کردن کد پستی اجباری است"),
    card_number: Yup.string().required(`متن پیام اجباری است.`),
    birthDate: Yup.string().required("انتخاب تاریخ تولد اجباری است."),
    amountPurchase: Yup.string().required(
      `مبلغ خرید اجباری است.`
    ),
    amount: Yup.string().required("وارد کردن مبلغ اجباری است"),
    question: Yup.string().required(`متن سوال اجباری است`),
  };
};
export default useValidator;
