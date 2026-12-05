import { useState } from 'react'

const users = [
  { id: '1', name: 'Amina Yusuf', institution: 'University of Nairobi', course: 'Computer Science', year: 'Year 4', skills: ['React', 'Firebase', 'Research'], bio: 'Frontend developer and campus innovation enthusiast.' },
  { id: '2', name: 'Brian Otieno', institution: 'Strathmore University', course: 'Software Engineering', year: 'Year 3', skills: ['Java', 'Flutter', 'Leadership'], bio: 'Building products that solve everyday problems.' },
  { id: '3', name: 'Wanjiku Njeri', institution: 'Kenyatta University', course: 'Journalism', year: 'Year 2', skills: ['Writing', 'Video', 'Photography'], bio: 'Digital storyteller interested in community projects.' },
  { id: '4', name: 'Kamau Mwangi', institution: 'JKUAT', course: 'Mechatronics', year: 'Year 4', skills: ['Arduino', 'Python', 'CAD'], bio: 'Hardware builder looking for software collaborators.' },
]

export function useUsers() {
  const [allUsers] = useState(users)
  return allUsers
}