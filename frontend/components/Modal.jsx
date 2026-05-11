import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Modal({ isOpen, onClose, onSubmit }) {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [mode, setMode] = useState("increase"); 

  if (!isOpen) return null;

  const updateValue = (field, value) => {
    setTime({
      ...time,
      [field]: Math.max(0, value)
    });
  };

  const increment = (field) => updateValue(field, time[field] + 1);
  const decrement = (field) => updateValue(field, time[field] - 1);

  
  const handleSubmit = () => {
    onSubmit(time, mode);
    onClose();
  };

  const InputBox = ({ label, field }) => (
    <motion.div
      whileHover={{ scale: 1.08 }}
      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/40 backdrop-blur-md shadow-md border border-white/30"
    >
      <span className="text-sm font-medium text-gray-700">{label}</span>

      <div className="flex items-center gap-2 bg-white/60 rounded-xl px-3 py-2 shadow-inner">
        <motion.button
          whileTap={{ scale: 0.8 }}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-lg hover:bg-gray-300 text-lg font-bold"
          onClick={() => decrement(field)}
        >
          −
        </motion.button>

        <input
          type="number"
          value={time[field]}
          onChange={(e) =>
            updateValue(field, Number(e.target.value || 0))
          }
          className="w-12 text-center text-lg font-semibold bg-transparent outline-none"
        />

        <motion.button
          whileTap={{ scale: 0.8 }}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-lg hover:bg-gray-300 text-lg font-bold"
          onClick={() => increment(field)}
        >
          +
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-md"
        >
          
          <motion.div
            initial={{ scale: 0.7, y: 60, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.7, y: 60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 12 }}
            className="bg-linear-to-br from-white/70 to-white/40 backdrop-blur-xl 
                       rounded-3xl p-8 w-520px shadow-2xl border border-white/30"
          >
            
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
              ⏳ Time Control Panel
            </h2>

            
            <div className="flex justify-center gap-3 mb-5">
              <button
                onClick={() => setMode("increase")}
                className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                  mode === "increase"
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Increase ⬆️
              </button>

              <button
                onClick={() => setMode("decrease")}
                className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                  mode === "decrease"
                    ? "bg-red-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Decrease ⬇️
              </button>
            </div>

            
            <div className="grid grid-cols-4 gap-5 mb-6">
              <InputBox label="Days" field="days" />
              <InputBox label="Hours" field="hours" />
              <InputBox label="Minutes" field="minutes" />
              <InputBox label="Seconds" field="seconds" />
            </div>

            
            <motion.div
              key={`${time.days}-${time.hours}-${time.minutes}-${time.seconds}-${mode}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center text-md mb-6"
            >
              <span className="text-gray-600">
                {mode === "increase" ? "Adding:" : "Reducing:"}
              </span>{" "}
              <span className="font-bold text-gray-800 text-lg">
                {time.days}d {time.hours}h {time.minutes}m {time.seconds}s
              </span>
            </motion.div>

            
            <div className="flex gap-4">
              <motion.button
                whileTap={{ scale: 0.9 }}
                className="w-full bg-gray-400 text-white py-3 rounded-xl hover:bg-gray-500"
                onClick={onClose}
              >
                Cancel
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                className={`w-full py-3 rounded-xl shadow-lg hover:shadow-xl ${
                  mode === "increase"
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                }`}
                onClick={handleSubmit}
              >
                {mode === "increase" ? "Apply Increase " : "Apply Decrease "}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}