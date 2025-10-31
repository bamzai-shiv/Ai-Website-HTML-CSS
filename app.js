
        // Create Particle System
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 50;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 15 + 's';
                particle.style.animationDuration = (15 + Math.random() * 10) + 's';
                particlesContainer.appendChild(particle);
            }
        }

        // Smooth Scroll Functions
        function scrollToChat() {
            document.getElementById('chat').scrollIntoView({ behavior: 'smooth' });
        }

        function scrollToFeatures() {
            document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
        }

        // AI Chat Functionality
        const chatBox = document.getElementById('chatBox');
        const chatInput = document.getElementById('chatInput');

        function sendMessage() {
            const message = chatInput.value.trim();
            if (message === '') return;

            // Add user message
            addMessage(message, 'user');
            chatInput.value = '';

            // Simulate AI response
            setTimeout(() => {
                const response = generateAIResponse(message);
                addMessage(response, 'ai');
            }, 1000);
        }

        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.className = `message ${sender}-message`;
            messageDiv.textContent = sender === 'ai' ? '🤖 ' + text : text;
            chatBox.appendChild(messageDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        }

        function generateAIResponse(input) {
            const lowerInput = input.toLowerCase();
            
            const responses = {
                'hello': 'Hello! How can I assist you with AI technology today?',
                'hi': 'Hi there! What would you like to explore?',
                'analyze': 'I can analyze complex data patterns and provide insights. What would you like me to analyze?',
                'trends': 'Current AI trends include neural networks, quantum computing integration, and ethical AI development.',
                'ideas': 'Here are some innovative ideas: 1) Personalized learning AI, 2) Predictive healthcare systems, 3) Smart energy management.',
                'solve': 'I excel at problem-solving! Please describe the challenge you\'re facing.',
                'features': 'Our key features include neural processing, lightning-fast computation, enterprise security, and global scalability.',
                'help': 'I can help with: analyzing data, generating ideas, solving problems, answering questions, and providing insights.',
                'capabilities': 'I have advanced natural language processing, pattern recognition, predictive analytics, and real-time learning capabilities.',
                'future': 'The future of AI involves more human-AI collaboration, ethical frameworks, and transformative applications across industries.',
            };

            for (const [key, response] of Object.entries(responses)) {
                if (lowerInput.includes(key)) {
                    return response;
                }
            }

            return 'That\'s an interesting question! Our AI processes information using advanced neural networks. Could you provide more details so I can assist you better?';
        }

        // Enter key to send message
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });

        // Animate Stats
        function animateStats() {
            const stats = document.querySelectorAll('.stat-number');
            
            stats.forEach(stat => {
                const target = parseFloat(stat.getAttribute('data-target'));
                const increment = target / 100;
                let current = 0;

                const updateStat = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.ceil(current) + (target === 99.9 ? '' : '');
                        requestAnimationFrame(updateStat);
                    } else {
                        stat.textContent = target + (target === 99.9 ? '' : '+');
                    }
                };

                updateStat();
            });
        }

        // Intersection Observer for Stats Animation
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }

        // Initialize
        createParticles();
