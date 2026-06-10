// import { useTranslation } from "react-i18next";
import * as Yup from "yup";



  const UseValidator=(values) => {
      const errors = {};
      const persianRegex = /^[\u0600-\u06FF\s]+$/;
     if (!values.first_name) {
       errors.first_name = "لطفا نام خود را بنویسید";
     } else if (values.first_name.length < 2) {
       errors.first_name = "لطفا نام خود را کامل بنویسید";
     } else if (!persianRegex.test(values.first_name)) {
       errors.first_name = "نام باید فقط شامل حروف فارسی باشد";
     }

     // Validate last name
     if (!values.last_name) {
       errors.last_name = "لطفا نام خانوادگی خود را بنویسید";
     } else if (values.last_name.length < 2) {
       errors.last_name = "لطفا نام خانوادگی خود را کامل بنویسید";
     } else if (!persianRegex.test(values.last_name)) {
       errors.last_name = "نام خانوادگی باید فقط شامل حروف فارسی باشد";
     }

      // Validate mobile
      const mobileRegex = /^(\+98|0)?9\d{9}$/;
      if (!values.mobile) {
        errors.mobile = "شماره تماس موبایل خود را وارد کنید";
      } else if (!mobileRegex.test(values.mobile)) {
        errors.mobile = "شماره تماس موبایل نامعتبر است";
      }

      // Validate email
      const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
      if (!values.email) {
        errors.email = "ایمیل خود را وارد کنید";
      } else if (!emailRegex.test(values.email)) {
        errors.email = "ایمیل وارد شده نامعتبر است";
      }

      // Validate password
      if (!values.password) {
        errors.password = "رمز عبور را وارد کنید";
      } else if (values.password.length < 8) {
        errors.password = "رمز عبور باید حداقل ۸ کاراکتر باشد";
      }

      // Validate repassword
      if (!values.repassword) {
        errors.repassword = "تکرار رمز عبور را وارد کنید";
      } else if (values.password !== values.repassword) {
        errors.repassword = "رمز عبور وارد شده با تکرار آن مطابقت ندارد";
      }

      return errors;
    }

export default UseValidator;
