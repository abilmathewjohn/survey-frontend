import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    phoneTime: '',
    device: '',
    socialMedia: '',
    socialMediaTime: '',
    studyHours: '',
    favoriteSubject: '',
    careerAspiration: '',
    gaming: '',
    gamingHours: '',
    favoriteGame: '',
    extracurricular: '',
    extracurricularHours: '',
    musicPreference: '',
    codingExperience: '',
    useAI: '',
    aiTools: [],
    aiFrequency: '',
    aiKnowledge: '',
    stressLevel: '',
    sleepHours: '',
    exerciseFrequency: '',
    futureEducation: '',
  });

  // Sound effects using Web Audio API
  const playSound = (type) => {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    if (type === 'click') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    } else if (type === 'submit') {
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(600, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
    }
    
    oscillator.start();
    oscillator.stop(ctx.currentTime + (type === 'click' ? 0.1 : 0.5));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        aiTools: checked
          ? [...prev.aiTools, value]
          : prev.aiTools.filter((tool) => tool !== value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const nextStep = () => {
    playSound('click');
    setStep((prev) => prev + 1);
  };
  const prevStep = () => {
    playSound('click');
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    playSound('submit');
    try {
      await axios.post('http://localhost:3000/api/survey', formData);
      alert("Survey submitted! You're a legend! 🎉");
      setFormData({
        name: '',
        email: '',
        phone: '',
        phoneTime: '',
        device: '',
        socialMedia: '',
        socialMediaTime: '',
        studyHours: '',
        favoriteSubject: '',
        careerAspiration: '',
        gaming: '',
        gamingHours: '',
        favoriteGame: '',
        extracurricular: '',
        extracurricularHours: '',
        musicPreference: '',
        codingExperience: '',
        useAI: '',
        aiTools: [],
        aiFrequency: '',
        aiKnowledge: '',
        stressLevel: '',
        sleepHours: '',
        exerciseFrequency: '',
        futureEducation: '',
      });
      setStep(1);
    } catch (error) {
      alert('Oops, something went wrong! 😔 Try again!');
    }
  };

  const progress = (step / 6) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 flex items-center justify-center p-4 font-sans">
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-lg w-full transform transition-all duration-500 hover:scale-102">
        <h1 className="text-4xl font-extrabold text-center mb-6 text-indigo-800 tracking-tight">
          Survey 
        </h1>
        <div className="relative w-24 h-24 mx-auto mb-6">
          <svg className="absolute w-full h-full" viewBox="0 0 36 36">
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="2"
            />
            <path
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#4f46e5"
              strokeWidth="2"
              strokeDasharray={`${progress}, 100`}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-indigo-700 font-bold">
            {step}/6
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-800">Your Info 📋</h2>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name 😎"
                className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email 📧"
                className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number 📱"
                className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                required
              />
              <button
                type="button"
                onClick={nextStep}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl shadow-lg hover:bg-indigo-700 transition transform hover:scale-105"
              >
                Next ➡️
              </button>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-800">Tech Habits 📱💻</h2>
              <div>
                <label className="block text-gray-700 mb-2">How much time on your phone daily? ⏰</label>
                <select
                  name="phoneTime"
                  value={formData.phoneTime}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="<1 hour">Less than 1 hour</option>
                  <option value="1-3 hours">1-3 hours</option>
                  <option value="3-5 hours">3-5 hours</option>
                  <option value=">5 hours">More than 5 hours</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Primary device? 💻</label>
                <select
                  name="device"
                  value={formData.device}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="Phone">Phone</option>
                  <option value="Tablet">Tablet</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Desktop">Desktop</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Favorite social media platform? 🌐</label>
                <select
                  name="socialMedia"
                  value={formData.socialMedia}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="Instagram">Instagram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="X">X</option>
                  <option value="YouTube">YouTube</option>
                  <option value="Snapchat">Snapchat</option>
                  <option value="Others">Others</option>
                  <option value="None">None</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Time spent on social media daily? 📲</label>
                <select
                  name="socialMediaTime"
                  value={formData.socialMediaTime}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="<1 hour">Less than 1 hour</option>
                  <option value="1-2 hours">1-2 hours</option>
                  <option value="2-4 hours">2-4 hours</option>
                  <option value=">4 hours">More than 4 hours</option>
                </select>
              </div>
              <div className="flex justify-between gap-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="w-full bg-gray-500 text-white py-3 rounded-xl shadow-lg hover:bg-gray-600 transition transform hover:scale-105"
                >
                  ⬅️ Back
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl shadow-lg hover:bg-indigo-700 transition transform hover:scale-105"
                >
                  Next ➡️
                </button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-800">School & Career 🎓</h2>
              <div>
                <label className="block text-gray-700 mb-2">Daily study hours? 📚</label>
                <select
                  name="studyHours"
                  value={formData.studyHours}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="<1 hour">Less than 1 hour</option>
                  <option value="1-2 hours">1-2 hours</option>
                  <option value="2-4 hours">2-4 hours</option>
                  <option value=">4 hours">More than 4 hours</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Favorite subject? 🧠</label>
                <select
                  name="favoriteSubject"
                  value={formData.favoriteSubject}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="Math">Math</option>
                  <option value="Science">Science</option>
                  <option value="English">English</option>
                  <option value="History">History</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Others">Others</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Dream career? 🚀</label>
                <input
                  type="text"
                  name="careerAspiration"
                  value={formData.careerAspiration}
                  onChange={handleChange}
                  placeholder="E.g., Engineer, Artist, Doctor..."
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Plans for higher education? 🎓</label>
                <select
                  name="futureEducation"
                  value={formData.futureEducation}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="College/University">College/University</option>
                  <option value="Vocational Training">Vocational Training</option>
                  <option value="Gap Year">Gap Year</option>
                  <option value="Work">Work</option>
                  <option value="Undecided">Undecided</option>
                </select>
              </div>
              <div className="flex justify-between gap-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="w-full bg-gray-500 text-white py-3 rounded-xl shadow-lg hover:bg-gray-600 transition transform hover:scale-105"
                >
                  ⬅️ Back
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl shadow-lg hover:bg-indigo-700 transition transform hover:scale-105"
                >
                  Next ➡️
                </button>
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-800">Hobbies & Fun 🎮🎵</h2>
              <div>
                <label className="block text-gray-700 mb-2">Do you play video games? 🎮</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input type="radio" name="gaming" value="Yes" onChange={handleChange} required className="mr-2" /> Yes
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="gaming" value="No" onChange={handleChange} className="mr-2" /> No
                  </label>
                </div>
              </div>
              {formData.gaming === 'Yes' && (
                <>
                  <div>
                    <label className="block text-gray-700 mb-2">Weekly gaming hours? ⏳</label>
                    <select
                      name="gamingHours"
                      value={formData.gamingHours}
                      onChange={handleChange}
                      className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                      required
                    >
                      <option value="">Select...</option>
                      <option value="<5 hours">Less than 5 hours</option>
                      <option value="5-10 hours">5-10 hours</option>
                      <option value="10-20 hours">10-20 hours</option>
                      <option value=">20 hours">More than 20 hours</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Favorite game? 🎲</label>
                    <input
                      type="text"
                      name="favoriteGame"
                      value={formData.favoriteGame}
                      onChange={handleChange}
                      placeholder="E.g., Minecraft, Fortnite..."
                      className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                      required
                    />
                  </div>
                </>
              )}
              <div>
                <label className="block text-gray-700 mb-2">Favorite music genre? 🎧</label>
                <select
                  name="musicPreference"
                  value={formData.musicPreference}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="Pop">Pop</option>
                  <option value="Hip-Hop">Hip-Hop</option>
                  <option value="Rock">Rock</option>
                  <option value="Classical">Classical</option>
                  <option value="Electronic">Electronic</option>
                  <option value="Others">Others</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Do you participate in extracurricular activities? 🏀</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input type="radio" name="extracurricular" value="Yes" onChange={handleChange} required className="mr-2" /> Yes
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="extracurricular" value="No" onChange={handleChange} className="mr-2" /> No
                  </label>
                </div>
              </div>
              {formData.extracurricular === 'Yes' && (
                <div>
                  <label className="block text-gray-700 mb-2">Weekly extracurricular hours? ⏰</label>
                  <select
                    name="extracurricularHours"
                    value={formData.extracurricularHours}
                    onChange={handleChange}
                    className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                    required
                  >
                    <option value="">Select...</option>
                    <option value="<5 hours">Less than 5 hours</option>
                    <option value="5-10 hours">5-10 hours</option>
                    <option value=">10 hours">More than 10 hours</option>
                  </select>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="w-full bg-gray-500 text-white py-3 rounded-xl shadow-lg hover:bg-gray-600 transition transform hover:scale-105"
                >
                  ⬅️ Back
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl shadow-lg hover:bg-indigo-700 transition transform hover:scale-105"
                >
                  Next ➡️
                </button>
              </div>
            </div>
          )}
          {step === 5 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-800">AI & Coding 🤖💻</h2>
              <div>
                <label className="block text-gray-700 mb-2">Do you use AI tools? (e.g., ChatGPT) 🤖</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input type="radio" name="useAI" value="Yes" onChange={handleChange} required className="mr-2" /> Yes
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="useAI" value="No" onChange={handleChange} className="mr-2" /> No
                  </label>
                </div>
              </div>
              {formData.useAI === 'Yes' && (
                <>
                  <div>
                    <label className="block text-gray-700 mb-2">Which AI tools do you use? 🔧</label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input type="checkbox" name="aiTools" value="ChatGPT" onChange={handleChange} className="mr-2" /> ChatGPT
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" name="aiTools" value="DeepSeek" onChange={handleChange} className="mr-2" /> DeepSeek
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" name="aiTools" value="Grok" onChange={handleChange} className="mr-2" /> Grok
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" name="aiTools" value="Claude" onChange={handleChange} className="mr-2" /> Claude
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" name="aiTools" value="Others" onChange={handleChange} className="mr-2" /> Others
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">How often do you use AI tools? 📅</label>
                    <select
                      name="aiFrequency"
                      value={formData.aiFrequency}
                      onChange={handleChange}
                      className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                      required
                    >
                      <option value="">Select...</option>
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Monthly">Monthly</option>
                      <option value="Rarely">Rarely</option>
                    </select>
                  </div>
                </>
              )}
              <div>
                <label className="block text-gray-700 mb-2">Do you know how to use AI tools effectively? 🧠</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input type="radio" name="aiKnowledge" value="Yes" onChange={handleChange} required className="mr-2" /> Yes
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="aiKnowledge" value="No" onChange={handleChange} className="mr-2" /> No
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="aiKnowledge" value="Maybe" onChange={handleChange} className="mr-2" /> Maybe
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Do you have coding experience? 💾</label>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input type="radio" name="codingExperience" value="Yes" onChange={handleChange} required className="mr-2" /> Yes
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="codingExperience" value="No" onChange={handleChange} className="mr-2" /> No
                  </label>
                </div>
              </div>
              <div className="flex justify-between gap-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="w-full bg-gray-500 text-white py-3 rounded-xl shadow-lg hover:bg-gray-600 transition transform hover:scale-105"
                >
                  ⬅️ Back
                </button>
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl shadow-lg hover:bg-indigo-700 transition transform hover:scale-105"
                >
                  Next ➡️
                </button>
              </div>
            </div>
          )}
          {step === 6 && (
            <div className="space-y-6 animate-fade-in">
              <h2 className="text-2xl font-semibold text-gray-800">Lifestyle & Wellness 🧘</h2>
              <div>
                <label className="block text-gray-700 mb-2">How stressed are you about school? 😓</label>
                <select
                  name="stressLevel"
                  value={formData.stressLevel}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="Not at all">Not at all</option>
                  <option value="Mildly">Mildly</option>
                  <option value="Moderately">Moderately</option>
                  <option value="Very">Very</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">How many hours do you sleep nightly? 😴</label>
                <select
                  name="sleepHours"
                  value={formData.sleepHours}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="<5 hours">Less than 5 hours</option>
                  <option value="5-7 hours">5-7 hours</option>
                  <option value="7-9 hours">7-9 hours</option>
                  <option value=">9 hours">More than 9 hours</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 mb-2">How often do you exercise? 🏃</label>
                <select
                  name="exerciseFrequency"
                  value={formData.exerciseFrequency}
                  onChange={handleChange}
                  className="w-full p-4 bg-gray-100 rounded-xl shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                  required
                >
                  <option value="">Select...</option>
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                  <option value="Monthly">Monthly</option>
                  <option value="Rarely">Rarely</option>
                </select>
              </div>
              <div className="flex justify-between gap-4">
                <button
                  type="button"
                  onClick={prevStep}
                  className="w-full bg-gray-500 text-white py-3 rounded-xl shadow-lg hover:bg-gray-600 transition transform hover:scale-105"
                >
                  ⬅️ Back
                </button>
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 rounded-xl shadow-lg hover:bg-green-700 transition transform hover:scale-105"
                >
                  Submit 🎊
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default App;