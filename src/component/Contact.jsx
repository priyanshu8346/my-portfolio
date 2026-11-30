function Contact() {
  return (
    <form
      className="contact-form"
      action="https://getform.io/f/d54d5487-2a90-4f20-92c0-f13b6e3572c7"
      method="POST"
      aria-label="Send a message"
    >
      <div className="contact-fields">
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows="4" required />
      </label>
      <button className="button button-secondary" type="submit">Send message</button>
    </form>
  );
}

export default Contact;
