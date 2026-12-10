import type { Project } from "../types";

const buildScreens = (folder: string, total: number) =>
	Array.from({ length: total }, (_, index) => {
		const path = `/projects/${folder}/preview-${index + 1}`;
		return {
			png: `${path}.png`,
			webp: `${path}.webp`,
			avif: `${path}.avif`,
		};
	});

export const projects: Project[] = [
	{
		id: "finance",
		folder: "mis-gastos",
		order: 0,
		stack: "React · Vite · Tailwind · Express · PostgreSQL · TanStack Query · Tesseract · Gemini · PWA",
		layout: "media-right",
		title: {
			es: "Mis Gastos",
			en: "Mis Gastos",
		},
		description: {
			es: "Administra las finanzas de toda una familia: gastos, cuotas, presupuestos, metas, deudas y flujo de caja en un panel para el administrador, más una vista compartida por enlace donde cada familiar consulta, paga y reporta lo suyo sin llamar.",
			en: "Runs a whole family's finances: expenses, installments, budgets, goals, debts and cash flow in an admin dashboard, plus a shared link view where each family member checks, pays and reports their part without calling.",
		},
		link: {
			repo: "https://github.com/joseCarlos1342/Mis_gastos_mensuales",
		},
		media: {
			kind: "images",
			screens: buildScreens("mis-gastos", 11),
			total: 11,
		},
	},
	{
		id: "game",
		folder: "mesa-primera",
		order: 1,
		stack: "Next.js · React · TypeScript · Tailwind · Colyseus · Supabase · Redis · LiveKit · PWA",
		layout: "video",
		title: {
			es: "Mesa de Primera",
			en: "Mesa de Primera",
		},
		description: {
			es: "Lleva la Primera, el juego de cartas tradicional colombiano, a una plataforma web en tiempo real para el club Primera Riverada los 4 Ases de Neiva: PWA táctil pensada para jugadores mayores, mesa multijugador con voz, motor autoritativo y administración que nunca ve las cartas de los jugadores.",
			en: "Brings Primera, the traditional Colombian card game, to a real-time web platform for the Primera Riverada los 4 Ases club in Neiva: a touch-first PWA designed for older players, a multiplayer table with voice, a server-authoritative engine and administration that never sees player cards.",
		},
		link: {
			repo: "https://github.com/joseCarlos1342/Mesa_primera",
		},
		media: {
			kind: "video",
			webm: "/projects/mesa-primera/demo-optimized.webm",
			mp4: "/projects/mesa-primera/demo-compatible.mp4",
		},
	},
	{
		id: "loans",
		folder: "prestamos",
		order: 2,
		stack: "Python · Flask · SQLite · AES-256 · Backups",
		layout: "media-right",
		title: {
			es: "Sistema de Préstamos",
			en: "Loan Management System",
		},
		description: {
			es: "Administra clientes, préstamos, abonos, alertas, flujo de caja y riesgo en un solo panel. Datos cifrados con AES-256 y respaldos automáticos para una operación diaria sin hojas de cálculo.",
			en: "Manages clients, loans, payments, alerts, cash flow and risk in one dashboard. AES-256 encrypted data and automatic backups for daily operations without spreadsheets.",
		},
		link: {
			repo: "https://github.com/joseCarlos1342/Sistema_prestamos_personales",
		},
		media: {
			kind: "images",
			screens: buildScreens("prestamos", 7),
			total: 7,
		},
	},
];
