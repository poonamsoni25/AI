import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 5,
    hours: 12,
    minutes: 30,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const scrollToRegister = () => {
    document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-neon-purple rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-neon-blue rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-neon-pink rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Buzzer Light Effect */}
          <div className="flex justify-center gap-4 mb-8">
            <div className="w-4 h-4 rounded-full bg-neon-pink animate-pulse shadow-lg shadow-neon-pink"></div>
            <div className="w-4 h-4 rounded-full bg-neon-yellow animate-pulse animation-delay-200 shadow-lg shadow-neon-yellow"></div>
            <div className="w-4 h-4 rounded-full bg-neon-blue animate-pulse animation-delay-400 shadow-lg shadow-neon-blue"></div>
            <div className="w-4 h-4 rounded-full bg-neon-green animate-pulse animation-delay-600 shadow-lg shadow-neon-green"></div>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight">
            Turn Your Team Into
            <span className="block bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue bg-clip-text text-transparent animate-glow">
              Game-Show Champions
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto font-light">
            The most electrifying team-building experience. Learn, compete, and win together.
          </p>

          {/* Countdown Timer */}
          <div className="mb-12">
            <p className="text-neon-yellow text-sm font-bold uppercase tracking-wider mb-4">Workshop Starts In:</p>
            <div className="flex justify-center gap-4 md:gap-6">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Minutes', value: timeLeft.minutes },
                { label: 'Seconds', value: timeLeft.seconds }
              ].map((item, index) => (
                <div key={index} className="bg-black/50 backdrop-blur-sm border-2 border-neon-purple rounded-lg p-4 md:p-6 min-w-[70px] md:min-w-[100px] shadow-lg shadow-neon-purple/50">
                  <div className="text-3xl md:text-5xl font-black text-white mb-1">{String(item.value).padStart(2, '0')}</div>
                  <div className="text-xs md:text-sm text-gray-400 uppercase tracking-wide">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <button 
            onClick={scrollToRegister}
            className="bg-gradient-to-r from-neon-pink to-neon-purple text-white text-xl md:text-2xl font-bold px-12 py-6 rounded-full hover:scale-110 transition-transform duration-300 shadow-2xl shadow-neon-purple/50 hover:shadow-neon-pink/50 animate-bounce-slow"
          >
            🎮 REGISTER NOW
          </button>

          <p className="text-gray-400 text-sm mt-6">Limited seats available • Early bird pricing ends soon</p>
        </div>
      </section>

      {/* What This Workshop Is About */}
      <section className="py-20 px-4 bg-black/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-center text-white mb-16">
            What This Workshop Is 
            <span className="text-neon-blue"> About</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🎨', title: 'Unleash Creativity', desc: 'Break free from routine with game-show inspired challenges' },
              { icon: '🤝', title: 'Team Bonding', desc: 'Build unbreakable connections through competitive fun' },
              { icon: '⚡', title: 'Performance Boost', desc: 'Sharpen quick-thinking and decision-making skills' },
              { icon: '🎯', title: 'Real Results', desc: 'Walk away with actionable strategies and memories' }
            ].map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 backdrop-blur-sm border border-neon-purple/30 rounded-2xl p-8 hover:border-neon-pink hover:scale-105 transition-all duration-300 shadow-xl">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-center text-white mb-16">
            How It <span className="text-neon-yellow">Works</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Join the Workshop', desc: 'Sign up and get your team ready for action', color: 'neon-purple' },
              { step: '02', title: 'Learn the Techniques', desc: 'Master game-show style strategies and mechanics', color: 'neon-blue' },
              { step: '03', title: 'Play Real Challenges', desc: 'Compete in live trivia, roleplay, and team games', color: 'neon-pink' },
              { step: '04', title: 'Win Rewards', desc: 'Climb the leaderboard and claim your prizes', color: 'neon-yellow' }
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className={`bg-gradient-to-br from-${item.color}/20 to-black border-2 border-${item.color} rounded-2xl p-8 hover:scale-105 transition-all duration-300 shadow-xl shadow-${item.color}/30`}>
                  <div className={`text-6xl font-black text-${item.color} mb-4 opacity-50`}>{item.step}</div>
                  <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-300">{item.desc}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-4xl text-neon-blue">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-20 px-4 bg-black/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-center text-white mb-16">
            Who It's <span className="text-neon-green">For</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: '👥', title: 'Teams', desc: 'Remote or in-office groups looking to connect' },
              { emoji: '🎨', title: 'Creators', desc: 'Content creators wanting fresh engagement ideas' },
              { emoji: '🎓', title: 'Students', desc: 'Student groups seeking fun learning experiences' },
              { emoji: '💼', title: 'Corporate', desc: 'Companies investing in team development' }
            ].map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-black to-purple-900/30 border border-neon-green/30 rounded-xl p-6 text-center hover:border-neon-green hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-3">{item.emoji}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Attend (Benefits) */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-center text-white mb-16">
            Why <span className="text-neon-pink">Attend</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { title: 'Builds Confidence', desc: 'Step into the spotlight and own your moment' },
              { title: 'Enhances Communication', desc: 'Learn to think fast and articulate clearly under pressure' },
              { title: 'Boosts Teamwork', desc: 'Collaborate, strategize, and win as one unit' },
              { title: 'Super Engaging Experience', desc: 'No boring lectures — just pure adrenaline and fun' }
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-4 bg-gradient-to-r from-purple-900/40 to-pink-900/40 backdrop-blur-sm border border-neon-pink/30 rounded-xl p-6 hover:border-neon-pink hover:scale-105 transition-all duration-300">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-neon-pink flex items-center justify-center text-white font-bold shadow-lg shadow-neon-pink/50">✓</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Inside the Workshop */}
      <section className="py-20 px-4 bg-black/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-center text-white mb-16">
            What's <span className="text-neon-blue">Inside</span>
          </h2>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { icon: '🎯', title: 'Live Challenges', color: 'purple' },
              { icon: '🎭', title: 'Roleplay', color: 'pink' },
              { icon: '🧠', title: 'Trivia Sessions', color: 'blue' },
              { icon: '🎮', title: 'Game Mechanics', color: 'yellow' },
              { icon: '🏆', title: 'Leaderboards', color: 'green' }
            ].map((item, index) => (
              <div key={index} className={`bg-gradient-to-br from-${item.color}-900/50 to-black border-2 border-neon-${item.color} rounded-xl p-6 text-center hover:scale-110 transition-all duration-300 shadow-xl shadow-neon-${item.color}/30`}>
                <div className="text-5xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-black text-center text-white mb-16">
            What Champions <span className="text-neon-yellow">Say</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Chen',
                role: 'Team Lead @ TechCorp',
                image: '👩‍💼',
                rating: 5,
                text: 'This workshop transformed our team dynamics! We went from awkward Zoom calls to a tight-knit squad. The game-show format made learning feel like play.'
              },
              {
                name: 'Marcus Rodriguez',
                role: 'Creative Director',
                image: '👨‍🎨',
                rating: 5,
                text: 'Absolutely electric! The energy was off the charts. My team still talks about the trivia showdown. Best investment in team building we\'ve ever made.'
              },
              {
                name: 'Priya Patel',
                role: 'Startup Founder',
                image: '👩‍💻',
                rating: 5,
                text: 'Game-changing experience! The confidence boost was real. My introverted developers became stage performers. The ROI on team morale was instant.'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 backdrop-blur-sm border border-neon-purple/30 rounded-2xl p-8 hover:border-neon-yellow hover:scale-105 transition-all duration-300 shadow-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">{testimonial.image}</div>
                  <div>
                    <h4 className="text-xl font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-neon-yellow text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-300 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-black/30 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">
            Ready to <span className="text-neon-pink">Play?</span>
          </h2>

          <div className="bg-gradient-to-br from-purple-900/50 via-pink-900/50 to-blue-900/50 backdrop-blur-sm border-4 border-neon-purple rounded-3xl p-12 shadow-2xl shadow-neon-purple/50 hover:scale-105 transition-all duration-300">
            <div className="inline-block bg-neon-yellow text-black text-sm font-bold px-4 py-2 rounded-full mb-6 uppercase tracking-wide">
              Early Bird Special
            </div>
            
            <div className="mb-6">
              <span className="text-gray-400 text-3xl line-through">$499</span>
              <div className="text-7xl md:text-8xl font-black text-white mb-2">
                $299
              </div>
              <p className="text-xl text-gray-300">per team (up to 10 people)</p>
            </div>

            <div className="bg-black/50 rounded-2xl p-8 mb-8 text-left">
              <h3 className="text-2xl font-bold text-white mb-4">What's Included:</h3>
              <ul className="space-y-3">
                {[
                  '3-hour interactive workshop session',
                  'Live game-show challenges & trivia',
                  'Professional host & facilitator',
                  'Digital certificate for all participants',
                  'Exclusive workshop materials & playbook',
                  'Post-workshop team performance report',
                  'Access to private community & resources'
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <span className="text-neon-green text-xl">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button 
              onClick={scrollToRegister}
              className="bg-gradient-to-r from-neon-pink to-neon-purple text-white text-2xl font-bold px-16 py-6 rounded-full hover:scale-110 transition-transform duration-300 shadow-2xl shadow-neon-pink/50 w-full md:w-auto"
            >
              🎮 CLAIM YOUR SPOT
            </button>

            <p className="text-gray-400 text-sm mt-6">💳 Secure payment • 30-day money-back guarantee</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-neon-purple rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-pink rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
            Don't Think.
            <span className="block bg-gradient-to-r from-neon-yellow via-neon-pink to-neon-purple bg-clip-text text-transparent">
              Just Play.
            </span>
          </h2>

          <p className="text-2xl text-gray-300 mb-12">
            Limited seats. Unlimited fun. Your team's transformation starts now.
          </p>

          <button 
            onClick={scrollToRegister}
            className="bg-gradient-to-r from-neon-yellow via-neon-pink to-neon-purple text-black text-3xl font-black px-20 py-8 rounded-full hover:scale-110 transition-transform duration-300 shadow-2xl hover:shadow-neon-yellow/50 animate-glow"
          >
            🚀 REGISTER NOW
          </button>

          <p className="text-neon-yellow text-sm mt-8 font-bold uppercase tracking-wider animate-pulse">
            ⚡ Limited Seats. Don't Think — Play. ⚡
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-sm py-8 px-4 border-t border-neon-purple/30">
        <div className="max-w-6xl mx-auto text-center text-gray-400 text-sm">
          <p>© 2025 Game Show Workshop. All rights reserved.</p>
          <p className="mt-2">Transform your team into champions. One game at a time.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
