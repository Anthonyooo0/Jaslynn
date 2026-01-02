'use client'

import React from 'react'
import { motion } from 'framer-motion'

// Organizations and certifications - text-based for healthcare
const organizations = [
  { name: '181st Urgent Care Center', displayName: '181st Urgent Care' },
  { name: 'Joint Commission', displayName: 'Joint Commission Accredited' },
  { name: 'UCA Standards', displayName: 'UCA Standards Compliant' },
  { name: 'New Jersey City University', displayName: 'NJCU' },
  { name: 'Bergen Community College', displayName: 'Bergen CC' },
  { name: 'Clinical Psychology', displayName: 'Clinical Psychology' },
]

export default function Companies() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text mb-4">
            Professional Affiliations
          </h2>
          <p className="text-lg text-muted">
            Healthcare organizations, accreditations, and educational institutions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {organizations.map((org, index) => (
            <motion.div
              key={org.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="flex items-center justify-center p-6 rounded-lg bg-bg border border-accent/20 hover:border-accent hover:shadow-md transition-all duration-300 group"
            >
              <div className="text-center">
                <p className="text-text font-semibold group-hover:text-accent transition-colors duration-300">
                  {org.displayName}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
