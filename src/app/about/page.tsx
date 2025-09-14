"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About (){
  const [showPopup, setShowPopup] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Email enregistré :", email);
    setShowPopup(false);
  };
  

  return (
    <div className="bg-white relative text-blue-900 min-h-screen top-44 p-6">
      {/* En-tête avec Ronel Mbami */}
      <motion.section
        className="flex flex-col items-center text-center mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Image
          src="/ronel-mbami.png"
          alt="Ronel Mbami"
          width={150}
          height={150}
          className="rounded-full h-52 w-52 border-4 border-blue-500 shadow-lg"
        />
        <h2 className="text-2xl font-bold mt-4">Ronel Bami</h2>
        <p className="text-lg">Responsable de Epsilon House</p>
      </motion.section>

      {/* Présentation d'Epsilon House */}
      <motion.section
        className="bg-blue-500 text-white p-6 rounded-lg shadow-md max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h1 className="text-3xl font-bold mb-4">Epsilon House</h1>
        <p className="text-lg">
          Epsilon House est une agence immobilière nouvellement créée qui aide les personnes à 
          trouver plus facilement et plus efficacement un logement. Avec la contribution des 
          bailleurs de différentes localités, nous permettrons à nos visiteurs de pouvoir se loger 
          plus rapidement et de manière conviviale...
        </p>
      </motion.section>

      {/* Bouton pour ouvrir la pop-up */}
      <motion.div
        className="text-center mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
      >
        <button
          onClick={() => setShowPopup(true)}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition"
        >
          Recevoir les nouveautés
        </button>
      </motion.div>

      {/* Pop-up de collecte d'email */}
      {showPopup && (
        <div className="fixed z-50 inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-2xl font-bold text-blue-900">Recevez les nouveautés</h2>
            <p className="mb-4 text-blue-700">Entrez votre email pour être informé des nouvelles annonces.</p>
            <form onSubmit={handleSubmit} className="flex flex-col">
              <input
                type="email"
                placeholder="Votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border border-blue-400 p-2 rounded mb-3"
              />
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
              >
                S'inscrire
              </button>
            </form>
            <button
              onClick={() => setShowPopup(false)}
              className="mt-3 text-blue-500 hover:underline"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


