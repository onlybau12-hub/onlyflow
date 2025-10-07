import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// ---- Header ----
function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-90">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div>
            <h1 className="text-lg font-semibold">OnlyFlow Studio</h1>
            <p className="text-xs text-gray-500">Talent & Content Agency</p>
          </div>
        </Link>

        <nav className="hidden md:flex gap-6 items-center text-sm">
          <Link to="/" className="hover:text-sky-600">Головна</Link>
          <Link to="/services" className="hover:text-sky-600">Послуги</Link>
          <Link to="/about" className="hover:text-sky-600">Про студію</Link>
          <Link to="/advantages" className="hover:text-sky-600">Переваги</Link>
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
    <section
      className="relative min-h-[80vh] flex items-center justify-center text-center"
      style={{
        backgroundImage: "url('/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40" /> {/* затемнение фона */}
      <div className="relative z-10 max-w-2xl bg-white/70 backdrop-blur-md rounded-2xl p-10 shadow-lg">
        <h2 className="text-4xl font-extrabold mb-4">
          Креативне агентство для моделей та контент-кріейторів
        </h2>
        <p className="text-gray-700 mb-6">
          Ми допомагаємо талановитим дівчатам розвивати особистий бренд і
          професійно монетизувати контент на digital-платформах.
        </p>
        <Link
          to="/contact"
          className="bg-sky-600 text-white px-6 py-3 rounded-md shadow hover:opacity-95"
        >
          Стати моделлю
        </Link>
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

// ---- About ----
function About() {
  return (
    <section className="py-12 max-w-5xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-6">Про студію</h3>
      <div className="bg-white/80 rounded-2xl p-6 shadow leading-relaxed text-gray-700 space-y-4">
        <p>
          <strong>OnlyFlow Studio</strong> — це сучасне digital-агентство, яке допомагає моделям, інфлюенсерам та контент-кріейторам 
          будувати особистий бренд і стабільно заробляти у digital-просторі. Ми створюємо професійний контент, 
          який не лише приваблює увагу, але й формує довіру та лояльність аудиторії.
        </p>
        <p>
          Ми поєднуємо досвід у сфері маркетингу, продакшну та менеджменту, щоб кожна модель відчувала себе впевнено 
          у своїй діяльності. Наша команда забезпечує повний цикл супроводу — від створення візуальної айдентики 
          до налаштування стратегій просування.
        </p>
        <p>
          Наша місія — зробити шлях кожної дівчини до власного успіху легким, прозорим і безпечним. 
          Ми дбаємо не лише про результат, а й про комфорт і розвиток наших моделей у довгостроковій перспективі.
        </p>
      </div>
    </section>
  );
}


// ---- Team ----
function Advantages() {
  const items = [
    {
      title: "Індивідуальний підхід",
      desc: "Ми не працюємо за шаблоном. Кожна модель отримує персональну стратегію розвитку — з урахуванням її стилю, цілей і рівня досвіду. Ми допомагаємо створити впізнаваний образ, який приносить результат.",
    },
    {
      title: "Повна конфіденційність",
      desc: "Усі матеріали, контент і комунікація залишаються приватними. Ми гарантуємо безпеку даних, захист акаунтів і абсолютну конфіденційність умов співпраці.",
    },
    {
      title: "Професійна команда",
      desc: "У студії працюють спеціалісти з маркетингу, фото- та відеопродакшну, дизайну, копірайтингу та менеджменту. Кожен із них має досвід роботи у fashion, медіа та контент-індустрії.",
    },
    {
      title: "Постійна підтримка",
      desc: "Ми завжди на зв’язку. Допомагаємо з плануванням контенту, спілкуванням з підписниками, аналітикою та адаптацією під нові тренди платформ.",
    },
    {
      title: "Прозора система співпраці",
      desc: "Усі умови обговорюються відкрито. Жодних прихованих комісій, неясних відсотків чи раптових змін. Ми за чесні відносини та довіру.",
    },
    {
      title: "Навчання та розвиток",
      desc: "Ми проводимо внутрішні консультації, ділимося досвідом, навчаємо основам просування, безпеки та роботи з аудиторією — щоб ти могла впевнено розвивати свій бренд самостійно.",
    },
  ];

  return (
    <section className="py-12 max-w-6xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-6">Переваги співпраці</h3>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((i) => (
          <div key={i.title} className="bg-white/80 rounded-xl shadow p-6 hover:shadow-md transition">
            <h4 className="font-semibold text-sky-600 mb-2">{i.title}</h4>
            <p className="text-gray-700 text-sm leading-relaxed">{i.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


// ---- Contact ----
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const file = form.photo.files[0];

    const token = "8340128901:AAG7guf7d6_Aw-8gav52YlVvtM5l-cI3g-o";
    const chatId = "574577646";

    try {
      // 🔹 Если пользователь прикрепил фото
      if (file) {
        const formData = new FormData();
        formData.append("chat_id", chatId);
        formData.append(
          "caption",
          `📩 Нова заявка від: ${name}\n✉️ Telegram: ${email}\n💬 Повідомлення: ${message}`
        );
        formData.append("photo", file);

        await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, {
          method: "POST",
          body: formData,
        });
      } else {
        // 🔹 Якщо фото немає — надсилаємо як звичайне текстове повідомлення
        await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: `📩 Нова заявка від: ${name}\n✉️ Email: ${email}\n💬 Повідомлення: ${message}`,
          }),
        });
      }

      // ✅ После успешной отправки — перенаправляем
      navigate("/thank-you");

    } catch (err) {
      console.error(err);
      alert("Помилка при надсиланні. Спробуйте ще раз.");
    }
  };

  return (
    <section className="py-12 max-w-4xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-6">Зв’язатися з нами</h3>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow space-y-4">
        <div>
          <label className="block text-sm text-gray-600">Ім’я</label>
          <input name="name" className="mt-1 w-full border border-gray-200 rounded-md px-3 py-2" placeholder="Ваше ім’я" required />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Telegram</label>
          <input name="email" className="mt-1 w-full border border-gray-200 rounded-md px-3 py-2" placeholder="@durov" required />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Повідомлення</label>
          <textarea name="message" className="mt-1 w-full border border-gray-200 rounded-md px-3 py-2" rows={4} placeholder="Ваш запит" />
        </div>
        <div>
          <label className="block text-sm text-gray-600">Фото (за бажанням)</label>
          <input name="photo" type="file" accept="image/*" className="mt-1 w-full text-sm text-gray-600" />
        </div>
        <button type="submit" className="bg-sky-600 text-white px-6 py-2 rounded-md">Надіслати</button>
      </form>
    </section>
  );
}



// ---- Privacy & Terms ----
function Privacy() {
  return (
    <div className="max-w-3xl mx-auto p-6 text-gray-700 leading-relaxed space-y-4">
      <h2 className="text-2xl font-bold mb-4">Політика конфіденційності</h2>
      <p>
        OnlyFlow Studio поважає конфіденційність користувачів. Ми збираємо лише
        ту інформацію, яку ви добровільно надаєте під час заповнення форм
        зв’язку або надсилання заявок.
      </p>
      <p>
        Зібрані дані використовуються виключно для комунікації з вами та
        надання наших послуг. Ми не передаємо ваші особисті дані третім
        особам без вашої згоди.
      </p>
      <p>
        Ви маєте право запитати видалення своїх даних у будь-який момент, 
        написавши на <span className="text-sky-600">hello@onlyflow.studio</span>.
      </p>
      <p>Оновлено: {new Date().toLocaleDateString("uk-UA")}</p>
    </div>
  );
}

function Terms() {
  return (
    <div className="max-w-3xl mx-auto p-6 text-gray-700 leading-relaxed space-y-4">
      <h2 className="text-2xl font-bold mb-4">Умови використання</h2>
      <p>
        Використовуючи вебсайт OnlyFlow Studio, ви погоджуєтеся з цими умовами.
        Вся інформація, розміщена на сайті, є власністю студії та захищена
        авторським правом.
      </p>
      <p>
        Користувачі несуть відповідальність за точність інформації, яку вони
        надсилають через форми сайту. OnlyFlow Studio залишає за собою право
        змінювати ці умови без попередження.
      </p>
      <p>
        Будь-які спори вирішуються у відповідності до чинного законодавства
        України.
      </p>
      <p>Оновлено: {new Date().toLocaleDateString("uk-UA")}</p>
    </div>
  );
}

//-----После отправки заявки
function ThankYou() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center text-center bg-gray-50 px-6">
      <div className="bg-white/80 p-10 rounded-2xl shadow-lg max-w-md">
        <h2 className="text-3xl font-bold text-sky-600 mb-4">Дякуємо!</h2>
        <p className="text-gray-700 mb-4">
          Ваша заявка успішно надіслана. Ми зв’яжемося з вами найближчим часом, щоб обговорити деталі.
        </p>
        <Link
          to="/"
          className="inline-block bg-sky-600 text-white px-6 py-2 rounded-md shadow hover:opacity-95"
        >
          Повернутися на головну
        </Link>
      </div>
    </section>
  );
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
            <Route path="/about" element={<About />} />
            <Route path="/advantages" element={<Advantages />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
			<Route path="/thank-you" element={<ThankYou />} />

          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
