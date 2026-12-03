import type { Project } from '../types/content'

export const projects: Project[] = [
    {
        id: 'musejournal',
        title: {
            en: 'MuseJournal',
            fr: 'MuseJournal'
        },
        genre: {
            en: 'Full-Stack',
            fr: 'Full-Stack'
        },
        status: {
            en: 'In the studio - demo early 2027',
            fr: 'En studio - démo début 2027'
        },
        description: {
            en: 'Your  life, told through music. A multi-user journaling app where every entry carries a mood and a song, with light and dark mode and a one-click demo login.',
            fr: 'Votre vie, racontée en musique. Une application de journal multi-utilisateur où chaque entrée a une humeur et une chanson, avec modes clair et sombre et connexion démo en un clic.'
        },
        stack: ['React', 'TypeScript', 'TailwindCSS', 'Spring Boot', 'PostgreSQL', 'Docker'],
    
        links: [
            {
                label: {
                    en: 'View code',
                    fr: 'Voir le code'
                },
                    
                url: 'https://github.com/imanemm/musejournal'
            },
            {
                label: {
                    en: 'Live demo',
                    fr: 'Démo en direct'
                },
                url: 'https://github.com/imanemm/musejournal'
            }
        ],
        sleeveArt: 'circles'
    },
    {
        id: 'portfolio',
        title: {
            en: 'Portfolio',
            fr: 'Portfolio'
        },
        genre: {
            en: 'Front-End',
            fr: 'Front-End'
        },
        status: {
            en: 'Released - December 2026',
            fr: 'Sortie - Décembre 2026'
        },
        description: {
            en: 'A bilingual portfolio website built with React, TypeScript and TailwindCSS, featuring a custom audio player and a responsive design.',
            fr: 'Un site web de portfolio bilingue construit avec React, TypeScript et TailwindCSS, avec un lecteur audio personnalisé et un design réactif.'
        },
        stack: ['React', 'TypeScript', 'TailwindCSS', 'Vite', 'i18next'],
        links: [
            {
                label: {
                    en: 'View code',
                    fr: 'Voir le code'
                },
                url: 'https://github.com/imanemm/portfolio_2.0'
            },
            {
                label: {
                    en: 'Live demo',
                    fr: 'Démo en direct'
                },
                url: 'https://portfolio-2-0-imanemm.vercel.app'
            }
        ],
        sleeveArt: 'burst'
    },
    {
        id: 'otams',
        title: {
            en: 'OTAMS',
            fr: 'OTAMS'
        },
        genre: {
            en: 'Mobile App',
            fr: 'Application mobile'
        },
        status: {
            en: 'Released - Fall 2025',
            fr: 'Sortie - Fall 2025'
        },
        description: {
            en: 'Online Tutoring Appointment Management System. A mobile app for students and tutors to manage their tutoring sessions, built with Android Studio, Java and Firebase.',
            fr: 'Système de gestion des rendez-vous de tutorat en ligne. Une application mobile pour les étudiants et les tuteurs afin de gérer leurs séances de tutorat, construite avec Android Studio, Java et Firebase.'
        },
        stack: ['Android Studio', 'Java', 'Firebase'],
        links: [
            {
                label: {
                    en: 'View code',
                    fr: 'Voir le code'
                },
                url: 'https://github.com/uOttawaSEG/project-group-9'
            },
            {
                label: {
                    en: 'Demo video',
                    fr: 'Vidéo de démo'
                },
                url: 'https://drive.google.com/file/d/1ItWz53Bi_AgMnePb4ZGd_yfKlA70vOe2/view?usp=sharing'
            }
        ],
        sleeveArt: 'stripes'
    },
    {
        id: 'soon', 
        title: {
            en: 'Next release',
            fr: 'Prochaine sortie'
        }, 
        genre: {
            en: 'Coming soon',
            fr: 'Bientôt disponible'
        },
        status: {
            en: 'Pressing now',
            fr: 'En pressage'
        },
        description: {
            en: 'New records land in the crate as I ship them.',
            fr: 'Les nouveaux disques arrivent dans le bac dès qu’ils sont prêts.'
        },
        stack: [],
        links: [
            {
                label: {
                    en: 'View code',
                    fr: 'Voir le code'
                },
                url: ''
            },
            {
                label: {
                    en: 'Live demo',
                    fr: 'Démo en direct'
                },
                url: ''
            }
        ],
        sleeveArt: 'soon',
    }
]
