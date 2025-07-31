import * as Yup from "yup";

export function validationSchema(includeImage) {
  const schema = {
    name: Yup.string()
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    phone: Yup.string()
      .required("Phone is required"),
    subject: Yup.string()
      .required("Subject is required"),
    message: Yup.string()
      .required("Message is required")
  };

  return Yup.object().shape(schema);
}