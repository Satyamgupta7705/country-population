const EMAIL = "forsatyam2018@gmail.com";

export const Contact = () => {
  // opens the visitor's own mail app with the message filled in
  const handleFormSubmit = (event) => {
    event.preventDefault();
    const { username, email, message } = Object.fromEntries(
      new FormData(event.currentTarget)
    );
    const subject = encodeURIComponent(`WorldAtlas message from ${username}`);
    const body = encodeURIComponent(
      `${message}\n\nName: ${username}\nEmail: ${email}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>

      <div className="contact-wrapper container">
        <form onSubmit={handleFormSubmit}>
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            aria-label="Your name"
            name="username"
            required
            autoComplete="name"
          />

          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            aria-label="Your email"
            name="email"
            required
            autoComplete="email"
          />

          <textarea
            className="form-control"
            rows="10"
            placeholder="Enter your message"
            aria-label="Your message"
            name="message"
            required
          ></textarea>

          <button type="submit">Send</button>
          <p className="form-note">
            Send opens your mail app. You can also write to{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </form>
      </div>
    </section>
  );
};
