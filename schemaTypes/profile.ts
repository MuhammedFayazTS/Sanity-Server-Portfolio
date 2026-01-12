import { defineField, defineType } from 'sanity'

const profile = defineType({
    name: 'profile',
    title: 'Profile',
    type: 'document',
    fields: [
        defineField({
            name: 'about',
            title: 'About Me',
            type: 'text',
            description: 'Write a short description about yourself. This will appear on your About page.',
            validation: (Rule) => Rule.required(),
        }),
    ],
    preview: {
        select: {
            title: 'about',
        },
        prepare({ title }) {
            return {
                title: 'About Section',
                subtitle: title ? title.slice(0, 50) + '...' : 'No description yet',
            }
        },
    },
})

export default profile
