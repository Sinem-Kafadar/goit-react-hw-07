import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactsOps";
import css from "./ContactItem.module.css";

const ContactItem = ({ contact }) => {
  const dispatch = useDispatch();

  return (
    <>
      <span>
        {contact.name}: {contact.number}
      </span>

      <button
        className={css.button}
        onClick={() => dispatch(deleteContact(contact.id))}
      >
        Delete
      </button>
    </>
  );
};

export default ContactItem;
