export const profile = {
  name: 'Joseph Chen',
  email: 'joseph@baoruh.com.tw',
  github: 'https://github.com/josepho0918',
  linkedin: 'https://www.linkedin.com/in/josepho0918',
  employer: 'Baoruh Electronics',
  companyUrl: 'https://www.baoruh.com',
};

export const projects = [
  {
    language: 'C++', repo: 'trim_tail', title: 'TrimTail for C++',
    description: 'Walk a source tree and strip trailing whitespace from C and C++ files, including headers.',
    example: 'int read_sensor() {  \n    return adc.read();    \n}',
  },
  {
    language: 'C#', repo: 'trim_tail_cs', title: 'TrimTail for .NET',
    description: 'Choose which file extensions to clean. Include C# code and Markdown documents in the same pass.',
    example: 'public int ReadSensor() {   \n    return adc.Read();  \n}',
  },
] as const;
