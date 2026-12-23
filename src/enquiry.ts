// Enquiry buttons open an email to the team with the subject set by the
// page and a short template, so the team knows which program it is about.
export const enquiryEmail = 'edu-travel@mapleleafedutravel.com'

export function enquiryMailto(subject: string, program?: string) {
  const body = [
    'Hello Maple Leaf Edu-Travel team,',
    '',
    'We would like to talk about a program for our students.',
    '',
    'School / organization:',
    'Country:',
    program
      ? `Program of interest: ${program}`
      : 'Program of interest (School Immersion / Travel to China / Chinese Language):',
    'Number of students and teachers:',
    'Student ages or grades:',
    'Preferred dates:',
    'Anything else we should know:',
    '',
    'Thank you,',
  ].join('\n')
  return `mailto:${enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
