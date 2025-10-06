import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// ---- Header ----
function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-500 to-rose-400 flex items-center justify-center text-white font-bold">OF</div>
          <div>
            <h1 className="text-lg font-semibold">OnlyFlow Studio</h1>
            <p className="text-xs text-gray-500">Talent & Content Agency</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 items-center text-sm">
          <Link to="/" className="hover:text-sky-600">Головна</Link>
          <Link to="/services" className="hover:text-sky-600">Послуги</Link>
          <Link to="/join" className="hover:text-sky-600">Приєднатися</Link>
          <Link to="/team" className="hover:text-sky-600">Команда</Link>
          <Link to="/contact" className="bg-sky-600 text-white px-4 py-2 rounded-md shadow hover:opacity-95">Зв'язатися</Link>
        </nav>
      </div>
    </header>
  );
}

// ---- Footer ----
function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-gray-600">© {new Date().getFullYear()} OnlyFlow Studio — Всі права захищені</div>
        <div className="flex gap-3">
          <Link className="text-gray-500 text-sm" to="/privacy">Політика конфіденційності</Link>
          <Link className="text-gray-500 text-sm" to="/terms">Умови</Link>
        </div>
      </div>
    </footer>
  );
}

// ---- Home ----
function Home() {
  return (
    <section className="py-20 text-center bg-gray-50">
      <h2 className="text-4xl font-extrabold">Креативне агентство для моделей та контент-кріейторів</h2>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">Ми допомагаємо талановитим дівчатам розвивати особистий бренд і професійно монетизувати контент.</p>
      <div className="mt-6">
        <Link to="/contact" className="bg-sky-600 text-white px-6 py-3 rounded-md shadow hover:opacity-95">Стати моделлю</Link>
      </div>
    </section>
  );
}

// ---- Services ----
function Services() {
  const list = [
    { title: "Продакшн", desc: "Фото, відео та стилізація" },
    { title: "Маркетинг", desc: "SMM, реклама, ріст аудиторії" },
    { title: "Менеджмент", desc: "Партнерства та безпека" },
    { title: "Навчання", desc: "Імідж та стратегія контенту" },
  ];
  return (
    <section className="py-12 max-w-6xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-6">Наші послуги</h3>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {list.map((item) => (
          <div key={item.title} className="p-6 bg-white rounded-xl shadow">
            <h4 className="font-semibold text-sky-600">{item.title}</h4>
            <p className="mt-2 text-sm text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---- Join (instead of Portfolio) ----
function Join() {
  return (
    <section className="py-12 max-w-4xl mx-auto px-6 text-center">
      <h3 className="text-3xl font-bold mb-6">Приєднуйся до команди</h3>
      <p className="text-gray-600 mb-8">Якщо ти впевнена перед камерою, любиш створювати контент і хочеш розвиватися у digital-індустрії — ми шукаємо саме тебе!</p>
      <Link to="/contact" className="bg-rose-500 text-white px-6 py-3 rounded-md shadow hover:opacity-95">Подати заявку</Link>
    </section>
  );
}

// ---- Team ----
function Team() {
  const members = [
    { name: "Анна", role: "Продюсер" },
    { name: "Олег", role: "Фотограф" },
    { name: "Марія", role: "SMM" },
    { name: "Ірина", role: "Менеджер" },
  ];
  return (
    <section className="py-12 max-w-6xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-6">Наша команда</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {members.map((m) => (
          <div key={m.name} className="text-center p-4 bg-white rounded-lg shadow-sm">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-sky-200 to-rose-200 flex items-center justify-center text-white font-bold text-xl">{m.name[0]}</div>
            <div className="mt-3 font-medium">{m.name}</div>
            <div className="text-sm text-gray-500">{m.role}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ---- Contact ----
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', photo: null });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files ? files[0] : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = "YOUR_TELEGRAM_BOT_TOKEN";
    const chatId = "YOUR_CHAT_ID";
    const message = `Нова заявка з сайту:\nІм'я: ${form.name}\nEmail: ${form.email}\nПовідомлення: ${form.message}`;

    const formData = new FormData();
    formData.append('chat_id', chatId);
    formData.append('caption', message);
    if (form.photo) {
      formData.append('photo', form.photo);
    }

    await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
      method: 'POST',
      body: formData,
    });

    alert('Дякуємо! Ваша заявка відправлена.');
    setForm({ name: '', email: '', message: '', photo: null });
  };

  return (
    <section className="py-12 max-w-4xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-6">Зв'язатися з нами</h3>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
        <div>
          <label className="block text-sm text-gray-600">Ім'я</label>
          <input name="name" value={form.name} onChange={handleChange} className="mt-1 w-full border border-gray-200 rounded-md px-3 py-2" placeholder="Ваше ім'я" />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="mt-1 w-full border border-gray-200 rounded-md px-3 py-2" placeholder="example@mail.com" />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Фото (опціонально)</label>
          <input type="file" name="photo" accept="image/*" onChange={handleChange} className="mt-1 w-full text-sm" />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Повідомлення</label>
          <textarea name="message" value={form.message} onChange={handleChange} className="mt-1 w-full border border-gray-200 rounded-md px-3 py-2" rows={4} placeholder="Ваш запит" />
        </div>
        <button type="submit" className="bg-sky-600 text-white px-6 py-2 rounded-md">Відправити</button>
      </form>
    </section>
  );
}

// ---- Privacy & Terms ----
function Privacy() {
  return <div className="max-w-3xl mx-auto p-6 text-sm text-gray-600">Тут можна розмістити текст політики конфіденційності.</div>;
}
function Terms() {
  return <div className="max-w-3xl mx-auto p-6 text-sm text-gray-600">Тут можна розмістити умови використання.</div>;
}

// ---- App ----
export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/join" element={<Join />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
