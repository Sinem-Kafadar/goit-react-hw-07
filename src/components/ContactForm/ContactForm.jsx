import { useDispatch } from 'react-redux';
import { addContact } from '../../redux/contactsOps';
import { Formik, Form, Field } from 'formik';
import css from "./ContactForm.module.css"; 

const ContactForm = () => {
  const dispatch = useDispatch();

  const handleSubmit = (values, actions) => {
    dispatch(addContact(values));
    actions.resetForm();
  };

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      onSubmit={handleSubmit}
    >
      <Form className={css.form}>
        <label className={css.label}>
          Name
          <Field type="text" name="name" className={css.input} required />
        </label>
        <label className={css.label}>
          Number
          <Field type="tel" name="number" className={css.input} required />
        </label>
        <button type="submit" className={css.button}>Add contact</button>
      </Form>
    </Formik>
  );
};

export default ContactForm;
