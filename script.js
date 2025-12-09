// Unsplash random photos (professional headshots)
const UNSPLASH_PHOTOS = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1507591064344-4c6ce005-128?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&h=400&fit=crop'
];

// Initialize app
class ResumeBuilder {
    constructor() {
        this.currentTemplate = 'modern';
        this.resumeData = this.loadFromLocalStorage();
        this.initializeEventListeners();
        this.initializeDynamicSections();
        this.setRandomPhoto();
        this.renderResume();
        this.initializePWA();
        this.initializeTheme();
    }

    initializeEventListeners() {
        // Form submission
        document.getElementById('resumeForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.updateResume();
        });

        // Dynamic section buttons
        document.getElementById('addExperience').addEventListener('click', () => this.addExperience());
        document.getElementById('addEducation').addEventListener('click', () => this.addEducation());

        // Template selection
        document.querySelectorAll('.template-option').forEach(option => {
            option.addEventListener('click', (e) => {
                document.querySelectorAll('.template-option').forEach(opt => opt.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.currentTemplate = e.currentTarget.dataset.template;
                this.renderResume();
            });
        });

        // Photo URL input
        document.getElementById('photoUrl').addEventListener('change', (e) => {
            document.getElementById('photoPreview').src = e.target.value || UNSPLASH_PHOTOS[0];
        });

        // Random photo button
        document.getElementById('randomPhoto').addEventListener('click', () => this.setRandomPhoto());

        // Download PDF
        document.getElementById('downloadPDF').addEventListener('click', () => this.downloadPDF());

        // Print
        document.getElementById('printBtn').addEventListener('click', () => window.print());

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());

        // Install PWA
        document.getElementById('installBtn').addEventListener('click', () => this.installPWA());

        // Fullscreen preview
        document.getElementById('fullscreenBtn').addEventListener('click', () => this.toggleFullscreen());

        // Clear data
        document.getElementById('clearData').addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Clear all resume data?')) {
                localStorage.clear();
                location.reload();
            }
        });

        // Export/Import data
        document.getElementById('exportData').addEventListener('click', (e) => {
            e.preventDefault();
            this.exportData();
        });

        document.getElementById('importData').addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('importFile').click();
        });

        document.getElementById('importFile').addEventListener('change', (e) => this.importData(e));
    }

    initializeDynamicSections() {
        // Add initial experience and education sections
        if (!this.resumeData.experiences || this.resumeData.experiences.length === 0) {
            this.addExperience();
        } else {
            this.resumeData.experiences.forEach(exp => this.createExperienceItem(exp));
        }

        if (!this.resumeData.educations || this.resumeData.educations.length === 0) {
            this.addEducation();
        } else {
            this.resumeData.educations.forEach(edu => this.createEducationItem(edu));
        }
    }

    createExperienceItem(data = {}) {
        const container = document.getElementById('experienceContainer');
        const id = Date.now() + Math.random();
        
        const item = document.createElement('div');
        item.className = 'dynamic-item';
        item.innerHTML = `
            <div class="item-header">
                <h4>Experience Entry</h4>
                <button type="button" class="btn-remove" data-id="${id}">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" class="exp-title" placeholder="Senior Developer" value="${data.title || ''}">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" class="exp-company" placeholder="Tech Corp Inc" value="${data.company || ''}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="text" class="exp-start" placeholder="Jan 2020" value="${data.start || ''}">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="text" class="exp-end" placeholder="Present" value="${data.end || ''}">
                </div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="exp-description" rows="3" placeholder="Responsibilities and achievements...">${data.description || ''}</textarea>
            </div>
        `;
        
        container.appendChild(item);
        
        // Add remove event listener
        item.querySelector('.btn-remove').addEventListener('click', () => {
            item.remove();
        });
        
        return id;
    }

    createEducationItem(data = {}) {
        const container = document.getElementById('educationContainer');
        const id = Date.now() + Math.random();
        
        const item = document.createElement('div');
        item.className = 'dynamic-item';
        item.innerHTML = `
            <div class="item-header">
                <h4>Education Entry</h4>
                <button type="button" class="btn-remove" data-id="${id}">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" class="edu-degree" placeholder="Bachelor of Science" value="${data.degree || ''}">
                </div>
                <div class="form-group">
                    <label>Field</label>
                    <input type="text" class="edu-field" placeholder="Computer Science" value="${data.field || ''}">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" class="edu-institution" placeholder="University Name" value="${data.institution || ''}">
                </div>
                <div class="form-group">
                    <label>Graduation Year</label>
                    <input type="text" class="edu-year" placeholder="2020" value="${data.year || ''}">
                </div>
            </div>
            <div class="form-group">
                <label>Achievements</label>
                <textarea class="edu-achievements" rows="2" placeholder="Honors, awards...">${data.achievements || ''}</textarea>
            </div>
        `;
        
        container.appendChild(item);
        
        item.querySelector('.btn-remove').addEventListener('click', () => {
            item.remove();
        });
        
        return id;
    }

    addExperience() {
        this.createExperienceItem();
    }

    addEducation() {
        this.createEducationItem();
    }

    collectFormData() {
        const experiences = [];
        document.querySelectorAll('#experienceContainer .dynamic-item').forEach(item => {
            experiences.push({
                title: item.querySelector('.exp-title').value,
                company: item.querySelector('.exp-company').value,
                start: item.querySelector('.exp-start').value,
                end: item.querySelector('.exp-end').value,
                description: item.querySelector('.exp-description').value
            });
        });

        const educations = [];
        document.querySelectorAll('#educationContainer .dynamic-item').forEach(item => {
            educations.push({
                degree: item.querySelector('.edu-degree').value,
                field: item.querySelector('.edu-field').value,
                institution: item.querySelector('.edu-institution').value,
                year: item.querySelector('.edu-year').value,
                achievements: item.querySelector('.edu-achievements').value
            });
        });

        return {
            personal: {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                jobTitle: document.getElementById('jobTitle').value,
                photo: document.getElementById('photoPreview').src,
                summary: document.getElementById('summary').value,
                skills: document.getElementById('skills').value.split(',').map(s => s.trim()).filter(s => s)
            },
            experiences,
            educations
        };
    }

    updateResume() {
        this.resumeData = this.collectFormData();
        this.saveToLocalStorage();
        this.renderResume();
        
        // Show success feedback
        const submitBtn = document.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Updated!';
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
        }, 2000);
    }

    renderResume() {
        const output = document.getElementById('resumeOutput');
        output.className = `resume-template ${this.currentTemplate}`;
        
        const data = this.resumeData.personal;
        const experiences = this.resumeData.experiences || [];
        const educations = this.resumeData.educations || [];
        
        output.innerHTML = `
            <div class="resume-header">
                <div class="resume-photo">
                    <img src="${data.photo || UNSPLASH_PHOTOS[0]}" alt="${data.fullName || 'Profile'}">
                </div>
                <div class="resume-info">
                    <h1>${data.fullName || 'Your Name'}</h1>
                    <div class="resume-title">${data.jobTitle || 'Professional Title'}</div>
                    <div class="contact-info">
                        ${data.email ? `<div class="contact-item"><i class="fas fa-envelope"></i> ${data.email}</div>` : ''}
                        ${data.phone ? `<div class="contact-item"><i class="fas fa-phone"></i> ${data.phone}</div>` : ''}
                    </div>
                </div>
            </div>
            
            ${data.summary ? `
            <div class="resume-section">
                <h2><i class="fas fa-user"></i> Professional Summary</h2>
                <p>${data.summary}</p>
            </div>
            ` : ''}
            
            ${experiences.length > 0 ? `
            <div class="resume-section">
                <h2><i class="fas fa-briefcase"></i> Work Experience</h2>
                ${experiences.map(exp => `
                    <div class="experience-item">
                        <div class="item-title">${exp.title || 'Job Title'}</div>
                        <div class="item-subtitle">${exp.company || 'Company'} | ${exp.start || 'Start'} - ${exp.end || 'End'}</div>
                        <p>${exp.description || 'Description of responsibilities and achievements.'}</p>
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${educations.length > 0 ? `
            <div class="resume-section">
                <h2><i class="fas fa-graduation-cap"></i> Education</h2>
                ${educations.map(edu => `
                    <div class="education-item">
                        <div class="item-title">${edu.degree || 'Degree'} in ${edu.field || 'Field'}</div>
                        <div class="item-subtitle">${edu.institution || 'Institution'} | ${edu.year || 'Year'}</div>
                        ${edu.achievements ? `<p>${edu.achievements}</p>` : ''}
                    </div>
                `).join('')}
            </div>
            ` : ''}
            
            ${data.skills && data.skills.length > 0 ? `
            <div class="resume-section">
                <h2><i class="fas fa-code"></i> Skills</h2>
                <div class="skills-container">
                    ${data.skills.map(skill => `
                        <span class="skill-tag">${skill}</span>
                    `).join('')}
                </div>
            </div>
            ` : ''}
        `;
    }

    setRandomPhoto() {
        const randomIndex = Math.floor(Math.random() * UNSPLASH_PHOTOS.length);
        const randomPhoto = UNSPLASH_PHOTOS[randomIndex];
        document.getElementById('photoPreview').src = randomPhoto;
        document.getElementById('photoUrl').value = randomPhoto;
    }

    async downloadPDF() {
        const downloadBtn = document.getElementById('downloadPDF');
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = '<span class="loading"></span> Generating PDF...';
        downloadBtn.disabled = true;

        try {
            // For GitHub Pages, we'll use html2canvas and jsPDF
            const resumeElement = document.getElementById('resumeOutput');
            
            // Create a print version
            const printWindow = window.open('', '_blank');
            printWindow.document.write(`
                <html>
                    <head>
                        <title>Resume - ${this.resumeData.personal.fullName || 'My Resume'}</title>
                        <style>
                            body { font-family: Arial, sans-serif; padding: 20px; }
                            .resume-template { max-width: 800px; margin: 0 auto; }
                        </style>
                    </head>
                    <body>
                        ${resumeElement.outerHTML}
                        <script>
                            window.onload = function() {
                                window.print();
                                setTimeout(() => window.close(), 1000);
                            };
                        <\/script>
                    </body>
                </html>
            `);
            printWindow.document.close();
            
        } catch (error) {
            console.error('PDF generation error:', error);
            alert('PDF generation failed. Please use the Print option instead.');
        } finally {
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
        }
    }

    initializePWA() {
        let deferredPrompt;
        
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            document.getElementById('installBtn').style.display = 'flex';
        });

        document.getElementById('installBtn').addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                const { outcome } = await deferredPrompt.userChoice;
                if (outcome === 'accepted') {
                    document.getElementById('installBtn').style.display = 'none';
                }
                deferredPrompt = null;
            }
        });
    }

    initializeTheme() {
        const savedTheme = localStorage.getItem('resume-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        
        const themeIcon = document.querySelector('#themeToggle i');
        themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('resume-theme', newTheme);
        
        const themeIcon = document.querySelector('#themeToggle i');
        themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    toggleFullscreen() {
        const previewSection = document.querySelector('.preview-section');
        
        if (!document.fullscreenElement) {
            previewSection.requestFullscreen?.();
        } else {
            document.exitFullscreen?.();
        }
    }

    saveToLocalStorage() {
        localStorage.setItem('resumeData', JSON.stringify(this.resumeData));
        localStorage.setItem('currentTemplate', this.currentTemplate);
    }

    loadFromLocalStorage() {
        const savedData = localStorage.getItem('resumeData');
        const savedTemplate = localStorage.getItem('currentTemplate');
        
        if (savedTemplate) {
            this.currentTemplate = savedTemplate;
            document.querySelectorAll('.template-option').forEach(opt => {
                opt.classList.toggle('active', opt.dataset.template === savedTemplate);
            });
        }

        if (savedData) {
            const data = JSON.parse(savedData);
            
            // Populate form fields
            if (data.personal) {
                document.getElementById('fullName').value = data.personal.fullName || '';
                document.getElementById('email').value = data.personal.email || '';
                document.getElementById('phone').value = data.personal.phone || '';
                document.getElementById('jobTitle').value = data.personal.jobTitle || '';
                document.getElementById('photoPreview').src = data.personal.photo || UNSPLASH_PHOTOS[0];
                document.getElementById('photoUrl').value = data.personal.photo || '';
                document.getElementById('summary').value = data.personal.summary || '';
                document.getElementById('skills').value = (data.personal.skills || []).join(', ');
            }
            
            return data;
        }
        
        return { personal: {}, experiences: [], educations: [] };
    }

    exportData() {
        const data = this.collectFormData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `resume-data-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    importData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                localStorage.setItem('resumeData', JSON.stringify(data));
                alert('Data imported successfully! Page will reload.');
                setTimeout(() => location.reload(), 1000);
            } catch (error) {
                alert('Error importing data. Invalid file format.');
            }
        };
        reader.readAsText(file);
        
        // Reset file input
        event.target.value = '';
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.resumeBuilder = new ResumeBuilder();
});

// Create hidden file input for import
const importInput = document.createElement('input');
importInput.type = 'file';
importInput.id = 'importFile';
importInput.accept = '.json';
importInput.style.display = 'none';
document.body.appendChild(importInput);