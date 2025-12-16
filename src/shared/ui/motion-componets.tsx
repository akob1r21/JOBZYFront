'use client'
import { motion } from 'framer-motion'
import React from 'react'
import { MotionComponetsProps } from '../model/global-types'
import {
	containerVariants,
	itemVariants,
	letter,
	sentence,
} from '../configs/motion-config'

export function MotionHeaderUptoDown({
	children,
	className,
	position,
}: MotionComponetsProps) {
	return (
		<motion.header
			initial={{ opacity: 0, y: position }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6 }}
			className={className}
		>
			{children}
		</motion.header>
	)
}

export function MotionDivUptoDown({
	children,
	className,
	position,
}: MotionComponetsProps) {
	return (
		<motion.div
			initial={{ opacity: 0, y: position }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, staggerChildren: 0.2 }}
			viewport={{ once: true }}
			className={className}
		>
			{children}
		</motion.div>
	)
}

export function MotionDivLeftandRight({
	children,
	className,
	position,
}: MotionComponetsProps) {
	return (
		<motion.div
			initial={{ opacity: 0, x: position }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.6 }}
			className={className}
		>
			{children}
		</motion.div>
	)
}

export function MotionTextH1({
	children,
	className,
	position,
}: MotionComponetsProps) {
	return (
		<motion.h1
			initial={{ opacity: 0, y: position }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, delay: 0.2 }}
			className={className}
		>
			{children}
		</motion.h1>
	)
}
export function MotionTextP({
	children,
	className,
	position,
}: MotionComponetsProps) {
	return (
		<motion.p
			initial={{ opacity: 0, y: position }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.6, delay: 0.2 }}
			className={className}
		>
			{children}
		</motion.p>
	)
}

export function MotionDivListContainer({
	children,
	className,
}: MotionComponetsProps) {
	return (
		<motion.div
			variants={containerVariants}
			initial='hidden'
			whileInView='visible'
			viewport={{ once: true }}
			className={className}
		>
			{children}
		</motion.div>
	)
}

export function MotionDivListChildren({
	children,
	className,
}: MotionComponetsProps) {
	return (
		<motion.div
			variants={itemVariants}
			whileHover={{ scale: 1.05, y: -5 }}
			className={className}
		>
			{children}
		</motion.div>
	)
}

export function MotionTypingText({ text }: { text: string }) {
	return (
		<motion.div
			className='text-2xl font-bold'
			variants={sentence}
			initial='hidden'
			animate='visible'
		>
			{text.split('').map((char, index) => (
				<motion.span key={index} variants={letter}>
					{char === ' ' ? '\u00A0' : char}
				</motion.span>
			))}
		</motion.div>
	)
}

export function MotionAsideUpandDown({
	children,
	className,
	position,
}: MotionComponetsProps) {
	return (
		<motion.aside
			className={className}
			initial={{ opacity: 0, y: position }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
		>
			{children}
		</motion.aside>
	)
}

export function MotionAsideLeftandRight({
	children,
	className,
	position,
}: MotionComponetsProps) {
	return (
		<motion.aside
			className={className}
			initial={{ opacity: 0, x: position }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.5 }}
		>
			{children}
		</motion.aside>
	)
}
