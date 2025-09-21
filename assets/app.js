// Diet Compass - Behavioral Nutrition Survey
// Complete survey functionality with scoring and personalized advice

class DietSurvey {
  constructor() {
    this.questions = [
      {
        id: 'hydration',
        text: 'How often do you drink water throughout the day?',
        options: [
          { value: 1, text: 'Rarely - I often forget to drink water' },
          { value: 2, text: 'Sometimes - I drink when I remember' },
          { value: 3, text: 'Often - I try to drink regularly' },
          { value: 4, text: 'Very often - I drink water consistently' },
          { value: 5, text: 'Always - I have a structured hydration routine' }
        ]
      },
      {
        id: 'produce',
        text: 'How many servings of fruits and vegetables do you typically eat per day?',
        options: [
          { value: 1, text: '0-1 servings' },
          { value: 2, text: '2-3 servings' },
          { value: 3, text: '4-5 servings' },
          { value: 4, text: '6-7 servings' },
          { value: 5, text: '8+ servings' }
        ]
      },
      {
        id: 'quality',
        text: 'How would you rate the quality of your food choices?',
        options: [
          { value: 1, text: 'Poor - Mostly processed/fast food' },
          { value: 2, text: 'Fair - Some whole foods, some processed' },
          { value: 3, text: 'Good - Mostly whole foods' },
          { value: 4, text: 'Very good - High quality, nutritious foods' },
          { value: 5, text: 'Excellent - Optimal nutrition choices' }
        ]
      },
      {
        id: 'portions',
        text: 'How well do you control your portion sizes?',
        options: [
          { value: 1, text: 'Poor - I often overeat' },
          { value: 2, text: 'Fair - Sometimes I eat too much' },
          { value: 3, text: 'Good - I usually eat appropriate portions' },
          { value: 4, text: 'Very good - I consistently control portions' },
          { value: 5, text: 'Excellent - I have perfect portion control' }
        ]
      },
      {
        id: 'mindful',
        text: 'How often do you practice mindful eating?',
        options: [
          { value: 1, text: 'Never - I eat quickly without thinking' },
          { value: 2, text: 'Rarely - I sometimes eat mindfully' },
          { value: 3, text: 'Sometimes - I try to be mindful' },
          { value: 4, text: 'Often - I usually eat mindfully' },
          { value: 5, text: 'Always - I always practice mindful eating' }
        ]
      },
      {
        id: 'regularity',
        text: 'How regular are your meal times?',
        options: [
          { value: 1, text: 'Very irregular - No set meal times' },
          { value: 2, text: 'Somewhat irregular - Inconsistent timing' },
          { value: 3, text: 'Moderately regular - Mostly consistent' },
          { value: 4, text: 'Very regular - Consistent meal times' },
          { value: 5, text: 'Perfectly regular - Fixed schedule' }
        ]
      },
      {
        id: 'snacking',
        text: 'How would you describe your snacking habits?',
        options: [
          { value: 1, text: 'Unhealthy - Frequent junk food snacks' },
          { value: 2, text: 'Poor - Mostly unhealthy snacks' },
          { value: 3, text: 'Mixed - Some healthy, some unhealthy' },
          { value: 4, text: 'Good - Mostly healthy snacks' },
          { value: 5, text: 'Excellent - Only nutritious snacks' }
        ]
      },
      {
        id: 'cooking',
        text: 'How often do you cook your own meals?',
        options: [
          { value: 1, text: 'Never - Always eat out or order in' },
          { value: 2, text: 'Rarely - Mostly eat out' },
          { value: 3, text: 'Sometimes - Mix of cooking and eating out' },
          { value: 4, text: 'Often - Mostly cook at home' },
          { value: 5, text: 'Always - Cook all meals at home' }
        ]
      },
      {
        id: 'variety',
        text: 'How varied is your diet?',
        options: [
          { value: 1, text: 'Very limited - Same foods repeatedly' },
          { value: 2, text: 'Limited - Little variety' },
          { value: 3, text: 'Moderate - Some variety' },
          { value: 4, text: 'Good variety - Many different foods' },
          { value: 5, text: 'Excellent variety - Very diverse diet' }
        ]
      },
      {
        id: 'balance',
        text: 'How well do you balance macronutrients (carbs, proteins, fats)?',
        options: [
          { value: 1, text: 'Poor - No attention to balance' },
          { value: 2, text: 'Fair - Some awareness of balance' },
          { value: 3, text: 'Good - Generally balanced' },
          { value: 4, text: 'Very good - Well balanced' },
          { value: 5, text: 'Excellent - Perfectly balanced' }
        ]
      }
    ];

    this.domainMapping = {
      hydration: 'Hydration',
      produce: 'Fruits & Vegetables',
      quality: 'Food Quality',
      portions: 'Portion Control',
      mindful: 'Mindful Eating',
      regularity: 'Meal Regularity',
      snacking: 'Snacking Habits',
      cooking: 'Home Cooking',
      variety: 'Diet Variety',
      balance: 'Macronutrient Balance'
    };

    this.answers = {};
    this.currentQuestion = 0;
    this.init();
  }

  init() {
    this.bindEvents();
    this.renderQuestions();
    this.loadFromStorage();
  }

  bindEvents() {
    const form = document.getElementById('survey-form');
    const resetBtn = document.getElementById('reset-btn');
    const retakeBtn = document.getElementById('retake-btn');
    const printBtn = document.getElementById('print-btn');
    const saveBtn = document.getElementById('save-btn');
    const adminLoginBtn = document.getElementById('admin-login-btn');
    const adminLogoutBtn = document.getElementById('admin-logout');
    const exportJsonBtn = document.getElementById('export-json');
    const exportCsvBtn = document.getElementById('export-csv');
    const refreshDataBtn = document.getElementById('refresh-data');
    const clearAllDataBtn = document.getElementById('clear-all-data');
    const closeAdminBtn = document.getElementById('close-admin');

    form?.addEventListener('submit', (e) => this.handleSubmit(e));
    resetBtn?.addEventListener('click', () => this.resetSurvey());
    retakeBtn?.addEventListener('click', () => this.retakeSurvey());
    printBtn?.addEventListener('click', () => this.printReport());
    saveBtn?.addEventListener('click', () => this.saveResult());
    adminLoginBtn?.addEventListener('click', () => this.handleAdminLogin());
    adminLogoutBtn?.addEventListener('click', () => this.handleAdminLogout());
    exportJsonBtn?.addEventListener('click', () => this.exportData('json'));
    exportCsvBtn?.addEventListener('click', () => this.exportData('csv'));
    refreshDataBtn?.addEventListener('click', () => this.refreshAdminData());
    clearAllDataBtn?.addEventListener('click', () => this.handleClearAllData());
    closeAdminBtn?.addEventListener('click', () => this.hideAdminPanel());

    // Admin panel link
    document.querySelector('.admin-link')?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.showAdminPanel();
    });
  }

  renderQuestions() {
    const questionsContainer = document.getElementById('questions');
    if (!questionsContainer) return;

    questionsContainer.innerHTML = '';

    this.questions.forEach((question, index) => {
      const questionElement = document.createElement('li');
      questionElement.className = 'question';
      questionElement.innerHTML = `
        <fieldset>
          <legend>${question.text}</legend>
          <div class="options">
            ${question.options.map((option, optionIndex) => `
              <label class="option">
                <input 
                  type="radio" 
                  name="${question.id}" 
                  value="${option.value}"
                  ${this.answers[question.id] === option.value ? 'checked' : ''}
                />
                <span class="option-text">${option.text}</span>
              </label>
            `).join('')}
          </div>
        </fieldset>
      `;
      questionsContainer.appendChild(questionElement);
    });

    // Add event listeners to radio buttons
    this.addRadioButtonListeners();
    this.updateProgress();
  }

  addRadioButtonListeners() {
    this.questions.forEach(question => {
      const radioButtons = document.querySelectorAll(`input[name="${question.id}"]`);
      radioButtons.forEach(radio => {
        radio.addEventListener('change', (e) => {
          if (e.target.checked) {
            this.answers[question.id] = parseInt(e.target.value);
            this.saveToStorage();
            this.updateProgress();
          }
        });
      });
    });
  }

  updateProgress() {
    const answeredQuestions = Object.keys(this.answers).length;
    const progress = (answeredQuestions / this.questions.length) * 100;
    const progressBar = document.getElementById('progress-bar');
    
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
      progressBar.setAttribute('aria-valuenow', progress);
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    
    // Collect answers
    const formData = new FormData(e.target);
    this.answers = {};
    
    this.questions.forEach(question => {
      const value = formData.get(question.id);
      if (value) {
        this.answers[question.id] = parseInt(value);
      }
    });

    // Check if all questions are answered
    if (Object.keys(this.answers).length !== this.questions.length) {
      alert('Please answer all questions before submitting.');
      return;
    }

    this.saveToStorage();
    this.generateReport();
  }

  generateReport() {
    const scores = this.calculateScores();
    const advice = this.generateAdvice(scores);
    
    this.displayReport(scores, advice);
    this.showReportSection();
    
    // Scroll to report
    const reportSection = document.getElementById('report-section');
    reportSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  calculateScores() {
    const domainScores = {};
    let totalScore = 0;

    this.questions.forEach(question => {
      const score = this.answers[question.id] || 0;
      domainScores[question.id] = score;
      totalScore += score;
    });

    const averageScore = totalScore / this.questions.length;
    const percentage = Math.round((averageScore / 5) * 100);

    return {
      total: totalScore,
      average: averageScore,
      percentage: percentage,
      domains: domainScores
    };
  }

  generateAdvice(scores) {
    const advice = [];
    const domainScores = scores.domains;

    // Overall assessment
    if (scores.percentage >= 80) {
      advice.push({
        type: 'strength',
        title: 'Excellent Overall Score!',
        text: 'You have a very healthy relationship with food. Keep up the great work!'
      });
    } else if (scores.percentage >= 60) {
      advice.push({
        type: 'opportunity',
        title: 'Good Foundation',
        text: 'You have a solid foundation with room for improvement in specific areas.'
      });
    } else {
      advice.push({
        type: 'priority',
        title: 'Focus on Improvement',
        text: 'There are several areas where you can make positive changes to your eating habits.'
      });
    }

    // Domain-specific advice
    Object.entries(domainScores).forEach(([domain, score]) => {
      if (score <= 2) {
        advice.push({
          type: 'priority',
          title: `Improve ${this.domainMapping[domain]}`,
          text: this.getDomainAdvice(domain, 'low')
        });
      } else if (score === 3) {
        advice.push({
          type: 'opportunity',
          title: `Enhance ${this.domainMapping[domain]}`,
          text: this.getDomainAdvice(domain, 'medium')
        });
      } else if (score >= 4) {
        advice.push({
          type: 'strength',
          title: `Great ${this.domainMapping[domain]}`,
          text: this.getDomainAdvice(domain, 'high')
        });
      }
    });

    return advice;
  }

  getDomainAdvice(domain, level) {
    const adviceMap = {
      hydration: {
        low: 'Try setting hourly reminders to drink water. Keep a water bottle nearby and aim for 8 glasses daily.',
        medium: 'You\'re doing well with hydration. Consider adding more variety with herbal teas or infused water.',
        high: 'Excellent hydration habits! You\'re well on your way to optimal health.'
      },
      produce: {
        low: 'Aim to add one serving of fruits or vegetables to each meal. Start with easy options like berries or baby carrots.',
        medium: 'Good progress with produce intake. Try adding more colorful vegetables to your plate.',
        high: 'Outstanding fruit and vegetable consumption! Your body is getting excellent nutrition.'
      },
      quality: {
        low: 'Focus on whole, unprocessed foods. Start by replacing one processed item with a whole food alternative.',
        medium: 'You\'re making good choices. Try to increase the proportion of whole foods in your diet.',
        high: 'Excellent food quality choices! You\'re nourishing your body with the best possible foods.'
      },
      portions: {
        low: 'Use smaller plates and practice the "half plate" rule: half vegetables, quarter protein, quarter carbs.',
        medium: 'Good portion awareness. Try using your hand as a guide for portion sizes.',
        high: 'Perfect portion control! You have excellent awareness of appropriate serving sizes.'
      },
      mindful: {
        low: 'Practice eating without distractions. Take time to chew slowly and savor each bite.',
        medium: 'Good mindful eating practices. Try to eat more slowly and pay attention to hunger cues.',
        high: 'Excellent mindful eating habits! You\'re truly present during meals.'
      },
      regularity: {
        low: 'Try to establish consistent meal times. Even small improvements in regularity can help your metabolism.',
        medium: 'Good meal timing. Consider setting regular snack times between meals.',
        high: 'Perfect meal regularity! Your body appreciates the consistent schedule.'
      },
      snacking: {
        low: 'Replace unhealthy snacks with nuts, fruits, or vegetables. Plan healthy snacks in advance.',
        medium: 'Good snacking habits. Try to make healthy snacks more convenient than unhealthy ones.',
        high: 'Excellent snacking choices! You\'re fueling your body with nutritious options.'
      },
      cooking: {
        low: 'Start with simple recipes. Even cooking one meal per week at home can make a big difference.',
        medium: 'Good home cooking habits. Try to gradually increase the number of home-cooked meals.',
        high: 'Outstanding home cooking! You have excellent control over your ingredients and nutrition.'
      },
      variety: {
        low: 'Try one new food each week. Experiment with different cuisines and cooking methods.',
        medium: 'Good dietary variety. Consider adding more colors and textures to your meals.',
        high: 'Excellent dietary variety! You\'re getting a wide range of nutrients and flavors.'
      },
      balance: {
        low: 'Focus on including protein, healthy fats, and complex carbs in each meal.',
        medium: 'Good macronutrient awareness. Try to balance your plate with all three macronutrients.',
        high: 'Perfect macronutrient balance! You\'re providing your body with optimal nutrition.'
      }
    };

    return adviceMap[domain]?.[level] || 'Keep up the good work in this area!';
  }

  displayReport(scores, advice) {
    // Update overview
    const overview = document.getElementById('report-overview');
    if (overview) {
      const scoreText = scores.percentage >= 80 ? 'Excellent work! You have outstanding dietary habits.' : 
                       scores.percentage >= 60 ? 'Good foundation! You have solid habits with room for improvement.' : 
                       'There are several areas where you can make positive changes to your eating habits.';
      
      overview.innerHTML = `
        <div style="font-size: 1.1rem; line-height: 1.6; margin-bottom: 16px;">
          Your overall diet score is <strong style="color: var(--brand);">${scores.percentage}%</strong>.
        </div>
        <div style="color: var(--muted);">
          ${scoreText}
        </div>
      `;
    }

    // Update score pill with icon
    const scorePill = document.getElementById('score-pill');
    if (scorePill) {
      const icon = scores.percentage >= 80 ? '🎉' : scores.percentage >= 60 ? '👍' : '💪';
      scorePill.innerHTML = `
        <span>${icon}</span>
        <span>${scores.percentage}%</span>
      `;
      scorePill.className = `score-pill ${scores.percentage >= 80 ? 'excellent' : scores.percentage >= 60 ? 'good' : 'needs-improvement'}`;
    }

    // Update domain scores with progress bars
    const domainScoresList = document.getElementById('domain-scores');
    if (domainScoresList) {
      domainScoresList.innerHTML = Object.entries(scores.domains)
        .map(([domain, score]) => {
          const percentage = (score / 5) * 100;
          const color = score >= 4 ? 'var(--success)' : score >= 3 ? 'var(--warning)' : 'var(--danger)';
          return `
            <li>
              <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                  <span class="domain-name">${this.domainMapping[domain]}</span>
                  <span class="domain-score">${score}/5</span>
                </div>
                <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; overflow: hidden;">
                  <div style="width: ${percentage}%; height: 100%; background: ${color}; border-radius: 3px; transition: width 0.8s ease;"></div>
                </div>
              </div>
            </li>
          `;
        }).join('');
    }

    // Update advice with enhanced formatting
    const adviceList = document.getElementById('advice-list');
    if (adviceList) {
      adviceList.innerHTML = advice.map(item => {
        const icons = {
          strength: '✨',
          opportunity: '🎯', 
          priority: '⚡'
        };
        return `
          <div class="advice-item ${item.type}">
            <h4>${icons[item.type]} ${item.title}</h4>
            <p>${item.text}</p>
          </div>
        `;
      }).join('');
    }
  }

  showReportSection() {
    const surveySection = document.getElementById('survey-section');
    const reportSection = document.getElementById('report-section');
    
    if (surveySection) surveySection.classList.add('hidden');
    if (reportSection) reportSection.classList.remove('hidden');
  }

  showSurveySection() {
    const surveySection = document.getElementById('survey-section');
    const reportSection = document.getElementById('report-section');
    
    if (surveySection) surveySection.classList.remove('hidden');
    if (reportSection) reportSection.classList.add('hidden');
  }

  resetSurvey() {
    this.answers = {};
    this.renderQuestions();
    this.clearStorage();
  }

  retakeSurvey() {
    this.showSurveySection();
    this.resetSurvey();
  }

  printReport() {
    window.print();
  }

  saveResult() {
    const name = document.getElementById('save-name')?.value?.trim();
    const email = document.getElementById('save-email')?.value?.trim();
    
    if (!name) {
      alert('Please enter your name to save the result.');
      return;
    }

    if (!email) {
      alert('Please enter your email address to save the result.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    const result = {
      name,
      email,
      timestamp: new Date().toISOString(),
      scores: this.calculateScores(),
      answers: this.answers
    };

    const savedResults = this.getSavedResults();
    savedResults.push(result);
    localStorage.setItem('dietSurveyResults', JSON.stringify(savedResults));

    alert('Result saved successfully! Thank you for participating.');
    
    // Disable the save form after successful save
    const saveBtn = document.getElementById('save-btn');
    const saveName = document.getElementById('save-name');
    const saveEmail = document.getElementById('save-email');
    
    if (saveBtn) saveBtn.disabled = true;
    if (saveName) saveName.disabled = true;
    if (saveEmail) saveEmail.disabled = true;
    
    // Update button text
    if (saveBtn) saveBtn.textContent = 'Result Saved ✓';
    if (saveBtn) saveBtn.style.background = 'var(--success)';
  }

  getSavedResults() {
    const saved = localStorage.getItem('dietSurveyResults');
    return saved ? JSON.parse(saved) : [];
  }

  loadFromStorage() {
    const saved = localStorage.getItem('dietSurveyAnswers');
    if (saved) {
      this.answers = JSON.parse(saved);
      this.renderQuestions();
    }
  }

  saveToStorage() {
    localStorage.setItem('dietSurveyAnswers', JSON.stringify(this.answers));
  }

  clearStorage() {
    localStorage.removeItem('dietSurveyAnswers');
    localStorage.removeItem('dietSurveyResults');
    // Clear all survey-related data
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('dietSurvey') || key.includes('survey')) {
        localStorage.removeItem(key);
      }
    });
  }

  showAdminPanel() {
    const adminModal = document.getElementById('admin-modal');
    if (adminModal) {
      adminModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      // Allow scrolling within the modal content
    }
  }

  hideAdminPanel() {
    const adminModal = document.getElementById('admin-modal');
    if (adminModal) {
      adminModal.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
  }

  preventDefaultScroll(e) {
    e.preventDefault();
  }

  createResponsePatternsChart(results) {
    const ctx = document.getElementById('response-chart');
    if (!ctx) {
      console.error('Response chart canvas not found');
      return;
    }

    try {
      // Analyze response patterns across all questions
      const responsePatterns = {};
      const questionLabels = [
        'Balanced Diet', 'Fruit/Vegetable Intake', 'Water Consumption',
        'Processed Foods', 'Meal Timing', 'Portion Control',
        'Macronutrient Balance', 'Sugar Intake', 'Meal Planning',
        'Nutritional Knowledge'
      ];

      questionLabels.forEach((label, index) => {
        responsePatterns[label] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      });

      results.forEach(result => {
        if (result.answers) {
          Object.keys(result.answers).forEach(questionKey => {
            const answer = result.answers[questionKey];
            const questionIndex = parseInt(questionKey.replace('q', '')) - 1;
            if (questionIndex >= 0 && questionIndex < questionLabels.length) {
              const label = questionLabels[questionIndex];
              if (responsePatterns[label] && responsePatterns[label][answer]) {
                responsePatterns[label][answer]++;
              }
            }
          });
        }
      });

      // Create radar chart data
      const datasets = [];
      const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];
      
      [1, 2, 3, 4, 5].forEach((score, index) => {
        const data = questionLabels.map(label => {
          const total = Object.values(responsePatterns[label]).reduce((a, b) => a + b, 0);
          return total > 0 ? (responsePatterns[label][score] / total) * 100 : 0;
        });
        
        datasets.push({
          label: `Score ${score}`,
          data: data,
          borderColor: colors[index],
          backgroundColor: colors[index] + '20',
          borderWidth: 2,
          pointBackgroundColor: colors[index],
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4
        });
      });

      new Chart(ctx, {
        type: 'radar',
        data: {
          labels: questionLabels.map(label => label.length > 15 ? label.substring(0, 15) + '...' : label),
          datasets: datasets
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#e2e8f0',
                usePointStyle: true,
                padding: 20
              }
            }
          },
          scales: {
            r: {
              beginAtZero: true,
              max: 100,
              ticks: {
                color: '#94a3b8',
                stepSize: 20
              },
              grid: {
                color: '#374151'
              },
              pointLabels: {
                color: '#e2e8f0',
                font: {
                  size: 10
                }
              }
            }
          }
        }
      });
    } catch (error) {
      console.error('Error creating response patterns chart:', error);
    }
  }

  createImprovementAreasChart(results) {
    const ctx = document.getElementById('improvement-chart');
    if (!ctx) {
      console.error('Improvement chart canvas not found');
      return;
    }

    try {
      // Calculate improvement areas (domains with lowest scores)
      const domainScores = {};
      const domains = [
        'Balanced Diet', 'Fruit/Vegetable Intake', 'Water Consumption',
        'Processed Foods', 'Meal Timing', 'Portion Control',
        'Macronutrient Balance', 'Sugar Intake', 'Meal Planning',
        'Nutritional Knowledge'
      ];

      domains.forEach(domain => {
        domainScores[domain] = [];
      });

      results.forEach(result => {
        if (result.domainScores) {
          Object.keys(result.domainScores).forEach(domain => {
            if (domainScores[domain]) {
              domainScores[domain].push(result.domainScores[domain]);
            }
          });
        }
      });

      // Calculate average scores and identify improvement areas
      const improvementData = domains.map(domain => {
        const scores = domainScores[domain];
        const average = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
        return {
          domain: domain,
          average: average,
          improvement: Math.max(0, 100 - average)
        };
      }).sort((a, b) => b.improvement - a.improvement);

      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: improvementData.slice(0, 5).map(item => 
            item.domain.length > 12 ? item.domain.substring(0, 12) + '...' : item.domain
          ),
          datasets: [{
            data: improvementData.slice(0, 5).map(item => item.improvement),
            backgroundColor: [
              '#ef4444',
              '#f59e0b',
              '#eab308',
              '#84cc16',
              '#22c55e'
            ],
            borderColor: '#1e293b',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#e2e8f0',
                usePointStyle: true,
                padding: 15
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const index = context.dataIndex;
                  const item = improvementData[index];
                  return `${item.domain}: ${item.improvement.toFixed(1)}% improvement needed`;
                }
              }
            }
          }
        }
      });
    } catch (error) {
      console.error('Error creating improvement areas chart:', error);
    }
  }

  createCompletionAnalysisChart(results) {
    const ctx = document.getElementById('completion-chart');
    if (!ctx) {
      console.error('Completion chart canvas not found');
      return;
    }

    try {
      // Analyze completion patterns
      const completionData = {
        completed: 0,
        partial: 0,
        incomplete: 0
      };

      results.forEach(result => {
        if (result.answers) {
          const answeredQuestions = Object.keys(result.answers).length;
          if (answeredQuestions === 10) {
            completionData.completed++;
          } else if (answeredQuestions >= 5) {
            completionData.partial++;
          } else {
            completionData.incomplete++;
          }
        }
      });

      new Chart(ctx, {
        type: 'pie',
        data: {
          labels: ['Fully Completed', 'Partially Completed', 'Incomplete'],
          datasets: [{
            data: [completionData.completed, completionData.partial, completionData.incomplete],
            backgroundColor: [
              '#22c55e',
              '#f59e0b',
              '#ef4444'
            ],
            borderColor: '#1e293b',
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#e2e8f0',
                usePointStyle: true,
                padding: 15
              }
            },
            tooltip: {
              callbacks: {
                label: function(context) {
                  const total = context.dataset.data.reduce((a, b) => a + b, 0);
                  const percentage = ((context.parsed / total) * 100).toFixed(1);
                  return `${context.label}: ${context.parsed} (${percentage}%)`;
                }
              }
            }
          }
        }
      });
    } catch (error) {
      console.error('Error creating completion analysis chart:', error);
    }
  }

  updateDetailedAnalytics(results) {
    try {
      this.updateTopDomains(results);
      this.updateWeakDomains(results);
      this.updateResponseStats(results);
      this.updateEngagementMetrics(results);
    } catch (error) {
      console.error('Error updating detailed analytics:', error);
    }
  }

  updateTopDomains(results) {
    const topDomainsEl = document.getElementById('top-domains');
    if (!topDomainsEl) return;

    const domainScores = {};
    const domains = [
      'Balanced Diet', 'Fruit/Vegetable Intake', 'Water Consumption',
      'Processed Foods', 'Meal Timing', 'Portion Control',
      'Macronutrient Balance', 'Sugar Intake', 'Meal Planning',
      'Nutritional Knowledge'
    ];

    domains.forEach(domain => {
      domainScores[domain] = [];
    });

    results.forEach(result => {
      if (result.domainScores) {
        Object.keys(result.domainScores).forEach(domain => {
          if (domainScores[domain]) {
            domainScores[domain].push(result.domainScores[domain]);
          }
        });
      }
    });

    const topDomains = domains.map(domain => {
      const scores = domainScores[domain];
      const average = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
      return { domain, average };
    }).sort((a, b) => b.average - a.average).slice(0, 5);

    topDomainsEl.innerHTML = topDomains.map(item => {
      const scoreClass = item.average >= 80 ? 'excellent' : 
                        item.average >= 60 ? 'good' : 
                        item.average >= 40 ? 'needs-improvement' : 'poor';
      return `
        <div class="domain-item">
          <span class="domain-name">${item.domain}</span>
          <span class="domain-score ${scoreClass}">${item.average.toFixed(1)}%</span>
        </div>
      `;
    }).join('');
  }

  updateWeakDomains(results) {
    const weakDomainsEl = document.getElementById('weak-domains');
    if (!weakDomainsEl) return;

    const domainScores = {};
    const domains = [
      'Balanced Diet', 'Fruit/Vegetable Intake', 'Water Consumption',
      'Processed Foods', 'Meal Timing', 'Portion Control',
      'Macronutrient Balance', 'Sugar Intake', 'Meal Planning',
      'Nutritional Knowledge'
    ];

    domains.forEach(domain => {
      domainScores[domain] = [];
    });

    results.forEach(result => {
      if (result.domainScores) {
        Object.keys(result.domainScores).forEach(domain => {
          if (domainScores[domain]) {
            domainScores[domain].push(result.domainScores[domain]);
          }
        });
      }
    });

    const weakDomains = domains.map(domain => {
      const scores = domainScores[domain];
      const average = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
      return { domain, average };
    }).sort((a, b) => a.average - b.average).slice(0, 5);

    weakDomainsEl.innerHTML = weakDomains.map(item => {
      const scoreClass = item.average >= 80 ? 'excellent' : 
                        item.average >= 60 ? 'good' : 
                        item.average >= 40 ? 'needs-improvement' : 'poor';
      return `
        <div class="domain-item">
          <span class="domain-name">${item.domain}</span>
          <span class="domain-score ${scoreClass}">${item.average.toFixed(1)}%</span>
        </div>
      `;
    }).join('');
  }

  updateResponseStats(results) {
    const responseStatsEl = document.getElementById('response-stats');
    if (!responseStatsEl) return;

    const stats = {
      totalResponses: 0,
      averageScore: 0,
      highestScore: 0,
      lowestScore: 100,
      completionRate: 0
    };

    let totalScore = 0;
    let completedSurveys = 0;

    results.forEach(result => {
      if (result.answers) {
        const answeredQuestions = Object.keys(result.answers).length;
        stats.totalResponses += answeredQuestions;
        
        if (result.totalScore !== undefined) {
          totalScore += result.totalScore;
          completedSurveys++;
          stats.highestScore = Math.max(stats.highestScore, result.totalScore);
          stats.lowestScore = Math.min(stats.lowestScore, result.totalScore);
        }
        
        if (answeredQuestions === 10) {
          stats.completionRate++;
        }
      }
    });

    stats.averageScore = completedSurveys > 0 ? totalScore / completedSurveys : 0;
    stats.completionRate = results.length > 0 ? (stats.completionRate / results.length) * 100 : 0;

    responseStatsEl.innerHTML = `
      <div class="stat-item">
        <span class="stat-name">Total Responses</span>
        <span class="stat-value">${stats.totalResponses}</span>
      </div>
      <div class="stat-item">
        <span class="stat-name">Average Score</span>
        <span class="stat-value">${stats.averageScore.toFixed(1)}%</span>
      </div>
      <div class="stat-item">
        <span class="stat-name">Highest Score</span>
        <span class="stat-value">${stats.highestScore}%</span>
      </div>
      <div class="stat-item">
        <span class="stat-name">Lowest Score</span>
        <span class="stat-value">${stats.lowestScore}%</span>
      </div>
      <div class="stat-item">
        <span class="stat-name">Completion Rate</span>
        <span class="stat-value">${stats.completionRate.toFixed(1)}%</span>
      </div>
    `;
  }

  updateEngagementMetrics(results) {
    const engagementEl = document.getElementById('engagement-metrics');
    if (!engagementEl) return;

    const metrics = {
      totalUsers: results.length,
      activeUsers: 0,
      averageTimeSpent: 0,
      returnUsers: 0
    };

    // Calculate engagement metrics
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    results.forEach(result => {
      if (result.timestamp) {
        const resultDate = new Date(result.timestamp);
        if (resultDate >= oneWeekAgo) {
          metrics.activeUsers++;
        }
      }
    });

    // Estimate time spent (assuming 30 seconds per question)
    metrics.averageTimeSpent = results.length > 0 ? 
      results.reduce((total, result) => {
        const answeredQuestions = result.answers ? Object.keys(result.answers).length : 0;
        return total + (answeredQuestions * 30);
      }, 0) / results.length : 0;

    engagementEl.innerHTML = `
      <div class="metric-item">
        <span class="metric-name">Total Users</span>
        <span class="metric-value">${metrics.totalUsers}</span>
      </div>
      <div class="metric-item">
        <span class="metric-name">Active (7 days)</span>
        <span class="metric-value">${metrics.activeUsers}</span>
      </div>
      <div class="metric-item">
        <span class="metric-name">Avg. Time Spent</span>
        <span class="metric-value">${Math.round(metrics.averageTimeSpent / 60)}m</span>
      </div>
      <div class="metric-item">
        <span class="metric-name">Engagement Rate</span>
        <span class="metric-value">${results.length > 0 ? ((metrics.activeUsers / metrics.totalUsers) * 100).toFixed(1) : 0}%</span>
      </div>
    `;
  }

  clearAllSubmissions() {
    // Clear all survey data from localStorage
    this.clearStorage();
    
    // Clear any cached data
    if (typeof(Storage) !== "undefined") {
      localStorage.clear();
    }
    
    console.log('All submissions cleared successfully');
    return true;
  }

  handleClearAllData() {
    if (confirm('Are you sure you want to clear ALL survey data? This action cannot be undone.')) {
      this.clearAllSubmissions();
      this.refreshAdminData();
      alert('All survey data has been cleared successfully!');
    }
  }

  handleAdminLogin() {
    const passcode = document.getElementById('admin-passcode')?.value;
    // More secure password - in production, this should be hashed and stored securely
    const correctPasscode = 'DietCompass2024!Admin#Secure';
    
    if (passcode === correctPasscode) {
      document.getElementById('admin-auth')?.classList.add('hidden');
      document.getElementById('admin-dashboard')?.classList.remove('hidden');
      this.loadAdminData();
      
      // Wait a bit for Chart.js to be fully loaded
      setTimeout(() => {
        this.initializeCharts();
      }, 100);
    } else {
      alert('Incorrect passcode. Please try again.');
      document.getElementById('admin-passcode').value = '';
    }
  }

  handleAdminLogout() {
    document.getElementById('admin-auth')?.classList.remove('hidden');
    document.getElementById('admin-dashboard')?.classList.add('hidden');
    document.getElementById('admin-passcode').value = '';
    this.hideAdminPanel();
  }

  refreshAdminData() {
    this.loadAdminData();
    this.initializeCharts();
    alert('Data refreshed successfully!');
  }

  loadAdminData() {
    const results = this.getSavedResults();
    this.updateAnalytics(results);
    this.updateRecordsList(results);
  }

  updateAnalytics(results) {
    // Update stats
    const totalSubmissions = results.length;
    const averageScore = results.length > 0 ? 
      Math.round(results.reduce((sum, r) => sum + r.scores.percentage, 0) / results.length) : 0;
    
    // Calculate weekly submissions
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weeklySubmissions = results.filter(r => new Date(r.timestamp) >= oneWeekAgo).length;

    // Update DOM
    document.getElementById('total-submissions').textContent = totalSubmissions;
    document.getElementById('average-score').textContent = `${averageScore}%`;
    document.getElementById('weekly-submissions').textContent = weeklySubmissions;
    document.getElementById('completion-rate').textContent = '100%'; // Since we have mandatory saving
  }

  updateRecordsList(results) {
    const recordsList = document.getElementById('records-list');
    const recordsEmpty = document.getElementById('records-empty');
    
    if (results.length === 0) {
      if (recordsList) recordsList.classList.add('hidden');
      if (recordsEmpty) recordsEmpty.classList.remove('hidden');
    } else {
      if (recordsList) recordsList.classList.remove('hidden');
      if (recordsEmpty) recordsEmpty.classList.add('hidden');
      
      if (recordsList) {
        recordsList.innerHTML = results.map((result, index) => `
          <div class="record-item" onclick="survey.showRecordDetail(${index})">
            <div class="record-header">
              <span class="record-name">${result.name}</span>
              <span class="record-score">${result.scores.percentage}%</span>
            </div>
            <div class="record-meta">
              <span class="record-date">${new Date(result.timestamp).toLocaleDateString()}</span>
              <span class="record-email">${result.email}</span>
            </div>
          </div>
        `).join('');
      }
    }
  }

  initializeCharts() {
    const results = this.getSavedResults();
    if (results.length === 0) return;

    // Check if Chart.js is loaded
    if (typeof Chart === 'undefined') {
      console.error('Chart.js is not loaded');
      return;
    }

    try {
      this.createScoreDistributionChart(results);
      this.createDomainAveragesChart(results);
      this.createTrendChart(results);
      this.createResponsePatternsChart(results);
      this.createImprovementAreasChart(results);
      this.createCompletionAnalysisChart(results);
      this.updateDetailedAnalytics(results);
    } catch (error) {
      console.error('Error initializing charts:', error);
    }
  }

  createScoreDistributionChart(results) {
    const ctx = document.getElementById('score-chart');
    if (!ctx) {
      console.error('Score chart canvas not found');
      return;
    }

    // Create score ranges
    const ranges = [
      { label: '0-20%', min: 0, max: 20, count: 0 },
      { label: '21-40%', min: 21, max: 40, count: 0 },
      { label: '41-60%', min: 41, max: 60, count: 0 },
      { label: '61-80%', min: 61, max: 80, count: 0 },
      { label: '81-100%', min: 81, max: 100, count: 0 }
    ];

    results.forEach(result => {
      const score = result.scores.percentage;
      const range = ranges.find(r => score >= r.min && score <= r.max);
      if (range) range.count++;
    });

    try {
      new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ranges.map(r => r.label),
        datasets: [{
          data: ranges.map(r => r.count),
          backgroundColor: [
            '#ff6b6b',
            '#ffd166', 
            '#4ce0b3',
            '#6aa6ff',
            '#7bd389'
          ],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#e6ecff',
              padding: 20
            }
          }
        }
      }
    });
    } catch (error) {
      console.error('Error creating score distribution chart:', error);
    }
  }

  createDomainAveragesChart(results) {
    const ctx = document.getElementById('domain-chart');
    if (!ctx) {
      console.error('Domain chart canvas not found');
      return;
    }

    const domainAverages = {};
    const domainNames = Object.keys(this.domainMapping);
    
    domainNames.forEach(domain => {
      const scores = results.map(r => r.scores.domains[domain] || 0);
      domainAverages[domain] = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    });

    try {
      new Chart(ctx, {
      type: 'radar',
      data: {
        labels: Object.values(this.domainMapping),
        datasets: [{
          label: 'Average Score',
          data: Object.values(domainAverages),
          backgroundColor: 'rgba(106, 166, 255, 0.2)',
          borderColor: '#6aa6ff',
          borderWidth: 2,
          pointBackgroundColor: '#6aa6ff',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#6aa6ff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            beginAtZero: true,
            max: 5,
            ticks: {
              color: '#93a1c6',
              stepSize: 1
            },
            grid: {
              color: '#273154'
            },
            pointLabels: {
              color: '#e6ecff'
            }
          }
        },
        plugins: {
          legend: {
            labels: {
              color: '#e6ecff'
            }
          }
        }
      }
    });
    } catch (error) {
      console.error('Error creating domain averages chart:', error);
    }
  }

  createTrendChart(results) {
    const ctx = document.getElementById('trend-chart');
    if (!ctx) {
      console.error('Trend chart canvas not found');
      return;
    }

    // Group by date
    const dailyData = {};
    results.forEach(result => {
      const date = new Date(result.timestamp).toLocaleDateString();
      dailyData[date] = (dailyData[date] || 0) + 1;
    });

    const sortedDates = Object.keys(dailyData).sort((a, b) => new Date(a) - new Date(b));
    const last7Days = sortedDates.slice(-7);

    try {
      new Chart(ctx, {
      type: 'line',
      data: {
        labels: last7Days,
        datasets: [{
          label: 'Submissions',
          data: last7Days.map(date => dailyData[date] || 0),
          borderColor: '#4ce0b3',
          backgroundColor: 'rgba(76, 224, 179, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#4ce0b3',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              color: '#93a1c6',
              stepSize: 1
            },
            grid: {
              color: '#273154'
            }
          },
          x: {
            ticks: {
              color: '#93a1c6'
            },
            grid: {
              color: '#273154'
            }
          }
        },
        plugins: {
          legend: {
            labels: {
              color: '#e6ecff'
            }
          }
        }
      }
    });
    } catch (error) {
      console.error('Error creating trend chart:', error);
    }
  }

  showRecordDetail(index) {
    const results = this.getSavedResults();
    const result = results[index];
    const detailDiv = document.getElementById('record-detail');
    
    if (detailDiv && result) {
      detailDiv.innerHTML = `
        <h3>${result.name} - ${result.scores.percentage}%</h3>
        <p><strong>Email:</strong> ${result.email}</p>
        <p><strong>Date:</strong> ${new Date(result.timestamp).toLocaleString()}</p>
        <div class="record-scores">
          <h4>Domain Scores:</h4>
          <ul>
            ${Object.entries(result.scores.domains).map(([domain, score]) => `
              <li>${this.domainMapping[domain]}: ${score}/5</li>
            `).join('')}
          </ul>
        </div>
        <button onclick="survey.hideRecordDetail()" class="btn">Close</button>
      `;
      detailDiv.classList.remove('hidden');
    }
  }

  hideRecordDetail() {
    const detailDiv = document.getElementById('record-detail');
    if (detailDiv) {
      detailDiv.classList.add('hidden');
    }
  }

  exportData(format) {
    const results = this.getSavedResults();
    
    if (results.length === 0) {
      alert('No data to export.');
      return;
    }

    if (format === 'json') {
      const dataStr = JSON.stringify(results, null, 2);
      this.downloadFile(dataStr, 'diet-survey-results.json', 'application/json');
    } else if (format === 'csv') {
      const csv = this.convertToCSV(results);
      this.downloadFile(csv, 'diet-survey-results.csv', 'text/csv');
    }
  }

  convertToCSV(results) {
    const headers = ['Name', 'Email', 'Date', 'Overall Score', 'Average Score', ...Object.keys(this.domainMapping)];
    const rows = results.map(result => [
      result.name,
      result.email,
      new Date(result.timestamp).toLocaleDateString(),
      result.scores.percentage,
      result.scores.average.toFixed(2),
      ...Object.values(result.scores.domains)
    ]);

    return [headers, ...rows].map(row => 
      row.map(field => `"${field}"`).join(',')
    ).join('\n');
  }

  downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

// Initialize the survey when the page loads
document.addEventListener('DOMContentLoaded', () => {
  window.survey = new DietSurvey();
});
