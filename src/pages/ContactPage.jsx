import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Masthead from '../components/Masthead.jsx';
import ToastMessage from '../components/ToastMessage.jsx';
import { profile } from '../data/profile.js';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      showToast('Email copied to clipboard!');
    } catch {
      showToast(`Email: ${profile.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!message.trim()) nextErrors.message = 'Please write a short message or question.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const subjectText = topic.trim()
      ? `[tiger-web] ${topic.trim()}`
      : 'Information from tiger-web';
    const bodyText = `Hi, I am ${name.trim()}:\n\n${message.trim()}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    showToast('Opening your email app — thanks for reaching out!');
  };

  return (
    <div>
      <Masthead
        title="Contact"
        subtitle="Contact makes sparks between us."
      />

      <div className="contact-container">
        <motion.div
          className="contact-card"
          initial={false}
        >
          <div className="text-center mb-4">
            <h2 className="font-script display-4 mb-2 text-dark">Welcome !!!</h2>
            <p className="text-secondary mb-2">
              Any idea or question about robotics, table tennis or any other things.
              <br />
              Please get in touch.
            </p>
            <p className="text-secondary mb-2">
              It will be exciting to make some like-minded friends.
            </p>
            <p className="text-muted small mb-0">
              If you have any life problems, feel free to talk to me.
              <br />
              Yet, you won&apos;t necessarily receive a reply. ^^
            </p>
          </div>

          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 p-3 rounded-3 bg-light border mb-4">
            <div className="d-flex align-items-center gap-2 overflow-hidden">
              <i className="fa-regular fa-envelope text-primary fs-5" />
              <span className="fw-medium text-dark text-truncate">{profile.email}</span>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-outline-primary rounded-pill px-3"
              onClick={handleCopyEmail}
            >
              <i className="fa-regular fa-copy me-1" />
              Copy Email
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="InputName" className="form-label fw-semibold">
                Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className={`form-control rounded-3 py-2 ${errors.name ? 'is-invalid' : ''}`}
                id="InputName"
                placeholder="Your Name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="InputTopic" className="form-label fw-semibold">
                Topic <span className="text-muted fw-normal small">(optional)</span>
              </label>
              <input
                type="text"
                className="form-control rounded-3 py-2"
                id="InputTopic"
                placeholder="e.g., Robotics, Table Tennis, Collaboration"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label htmlFor="Textarea" className="form-label fw-semibold">
                Tell me about your idea or questions <span className="text-danger">*</span>
              </label>
              <textarea
                className={`form-control rounded-3 py-2 ${errors.message ? 'is-invalid' : ''}`}
                id="Textarea"
                rows="5"
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message)
                    setErrors((prev) => ({ ...prev, message: undefined }));
                }}
              />
              {errors.message && <div className="invalid-feedback">{errors.message}</div>}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg rounded-pill px-5 w-100 w-sm-auto d-inline-flex align-items-center justify-content-center gap-2"
            >
              <i className="fa-regular fa-paper-plane" />
              <span>GoGo !!!</span>
            </button>
          </form>
        </motion.div>
      </div>

      <ToastMessage message={toast} />
    </div>
  );
}
