import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const messages = [
    "You are my real-life superhero. 🦸‍♀️",
    "Your hugs fix everything, Ammi. 🤗",
    "I’m lucky I got you as my Ammi. 🍀",
    "Your smile is my peace. ✨",
    "I’ll always make you proud, I promise. ❤️",
    "You are the heart of our home. 🏠",
    "Thank you for your endless patience. 🙏",
    "Your cooking is a taste of heaven. 🍲",
    "You taught me how to be strong. 💪",
    "Every day with you is a gift. 🎁",
    "Your love is my greatest strength. 💖",
    "To the world you are a mother, but to me you are the world. 🌍",
    "Ammi, you make everything better just by being there. 🌸",
    "Sharmila, your name means grace, and you live up to it every day. ✨"
];

const MessageGenerator = () => {
    const [index, setIndex] = useState(-1);
    const [isAnimating, setIsAnimating] = useState(false);

    const generateMessage = () => {
        setIsAnimating(true);
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * messages.length);
        } while (newIndex === index);

        setIndex(newIndex);
        setTimeout(() => setIsAnimating(false), 500);
    };

    return (
        <div className="w-full flex flex-col items-center justify-center py-20 px-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card-cinematic p-10 max-w-lg w-full text-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-gold-glow to-pink-500" />

                <h3 className="playfair text-xl mb-8 text-white/70">A little something for you...</h3>

                <div className="h-40 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        {index === -1 ? (
                            <motion.p
                                key="initial"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-lg italic text-white/50"
                            >
                                Click the button below to see a message 💌
                            </motion.p>
                        ) : (
                            <motion.p
                                key={index}
                                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 1.1, y: -10 }}
                                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                                className="text-2xl font-medium text-glow-pink leading-relaxed"
                            >
                                "{messages[index]}"
                            </motion.p>
                        )}
                    </AnimatePresence>
                </div>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={generateMessage}
                    disabled={isAnimating}
                    className="btn-premium mt-8"
                >
                    {index === -1 ? "Click for a Surprise, Ammi 💌" : "Another Message? ✨"}
                </motion.button>
            </motion.div>
        </div>
    );
};

export default MessageGenerator;
