export const GH = 'https://github.com/Anmol-Gangawat'
export const LI = 'https://www.linkedin.com/in/anmol-gangawat'

// Inline SVG icons (trusted, static strings)
export const I: Record<string, string> = {gh:'<svg viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
li:'<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4z"/></svg>',
ml:'<svg class="s" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
ph:'<svg class="s" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/></svg>',
pin:'<svg class="s" viewBox="0 0 24 24"><path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
eye:'<svg class="s" viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'}


// [title, badge keys, description]
export const SV: [string, string[], string][] = [['Mobile App Development',['gt','rx','rn','js','io'],'I build fast, reliable mobile apps with React Native for both iOS and Android. From the first idea to the final release, I focus on smooth, easy-to-use experiences with real-time features that work well in daily use and support your business goals.'],
['Web Development',['rx','re','nx','h5','c3'],'I build responsive, user-friendly websites and dashboards with React.js and Next.js. Whether you need an admin panel, an e-commerce site or a full POS system, I deliver fast, reusable and well-structured interfaces that help your business grow.'],
['Backend Development',['gq','dk','nd','ex','aw'],'I build secure, scalable backends with Node.js and Express.js. I create REST and GraphQL APIs, JWT authentication and real-time systems with Socket.io, and I deploy on AWS so your applications stay fast under heavy traffic.'],
['Database Management',['my','pg','mg','rd','sq'],'I design efficient schemas and optimise queries across MySQL, PostgreSQL, MongoDB and Redis. I keep data organised, fast and safe, so your applications can handle complex workloads without slowing down.']]

// [date, title, company, bullets]
export const EX: [string, string, string, string[]][] = [['Dec 2025 - Present','Senior Full-Stack Developer – POS System','@Jabit Soft Private Limited, Noida',['Built POS modules that improved warehouse sales efficiency by 15%.','Developed real-time inventory systems and automated voucher generation.','Improved the customer experience, leading to 20% better brand engagement.','Stack: Next.js, GraphQL, AWS, MySQL.']],
['Aug 2024 - Dec 2025','Senior Full-Stack Developer – Car Lelo','@Jabit Soft Private Limited',['Developed an admin dashboard that cut task completion time by 30%.','Designed and integrated loan processing modules, improving efficiency by 20%.','Built reusable frontend components and optimised API integrations.']],
['Jan 2023 - Aug 2024','Full-Stack Developer – Sparky Warehouse','@Jabit Soft Private Limited',['Improved process efficiency by 30% by optimising customised product workflows.','Resolved platform limitations, resulting in a 40% increase in online sales.','Developed secure REST APIs for token-based authentication using JWT and Passport.js.']],
['Nov 2021 - Jan 2023','Full-Stack Developer – Move My Stuff','@Jabit Soft Private Limited',['Reduced issue resolution time by 50% with a centralised tracking system.','Improved tracking accuracy by 35% with real-time updates using Socket.io.','Developed scalable APIs and optimised logistics workflows.']],
['Mar 2019 - Oct 2019','Full-Stack Developer Intern','@Rajnap Technosoft Pvt Ltd, Noida',['Designed and optimised PostgreSQL database schemas for scalable applications.','Designed relational database architecture and improved query performance.']],
['2021 - 2023','Master of Computer Applications (MCA)','@Maharshi Dayanand University, Rohtak',['CGPA 8.31/10.']],
['2016 - 2019','Bachelor of Computer Applications (BCA)','@Bharati Vidyapeeth, New Delhi',['CGPA 7.0/10.']]]

// [group, [label, badge key][]]
export const SK: [string, [string, string][]][] = [['Programming Languages',[['JavaScript','js'],['TypeScript','ts']]],['Frontend Development',[['Next.js','nx'],['React.js','re'],['HTML','h5'],['CSS','c3'],['Redux','rx'],['Bootstrap','bs'],['Ant Design','ad']]],['Backend Development',[['Node.js','nd'],['Express.js','ex'],['Socket.io','io'],['GraphQL','gq'],['Passport.js','ps']]],['Mobile App Development',[['React Native','rn']]],['Database Management',[['MongoDB','mg'],['PostgreSQL','pg'],['MySQL','my'],['Redis','rd']]],['Cloud & DevOps',[['AWS','aw'],['Docker','dk'],['Kubernetes','k8'],['CI/CD','ci'],['Azure','az']]],['Tools',[['Git','gt'],['Jira','jr'],['Postman','pm'],['VS Code','vs']]],['Nontechnical Skills',[['Problem Solving','pr'],['Collaboration','co'],['Agile/Scrum','ag']]]]

// [name, badge key, description, tags]
// [name, badge key, description, tags, website]
export const PJ: [string, string, string, string[], string][] = [
['RSLDC Live Dekho','rn','The RSLDC Live Camera Monitoring System is a real-time surveillance and governance tool operated by the Rajasthan Skill & Livelihoods Development Corporation (RSLDC) to monitor its skill development centers across Rajasthan.',['React', 'Next.js','Node.js','PostGrace'],'https://www.rsldclivedekho.in'],
['Koala-Trans','rn','Koala-Trans is a transportation service platform based in Australia that helps customers access reliable transport and moving services.',['React', 'Next.js','Node.js','MySQL'],'https://transfront.jsuite.in/login'],
['Move My Stuff','rn','A logistics app for moving services with real-time tracking and a central issue system, which cut issue resolution time by 50%.',['React Native','Node.js','Socket.io','MongoDB'],'https://play.google.com/store/apps/details?id=app.movemystuff.com.au'],
['Car-Lelo App','re','An automotive and finance platform with an admin dashboard and loan processing modules that improved efficiency by 20%.',['React.js','Redux','Node.js','MySQL'],'https://play.google.com/store/apps/details?id=sales.carlelo.com&pli=1'],
['Paisa-Lello Web','re','A web portal for automotive finance, with reusable components and optimised API integrations.',['React.js','Node.js','MySQL'],'https://www.paisalello.com'],
['Paisa-Lello CRM','re','A CRM for the automotive finance team to manage customers and loan applications.',['React.js','Node.js','MySQL'],'https://crm.paisalello.com'],
['Sparky Web','re','A warehouse and retail web platform with secure token login that helped drive a 40% increase in online sales.',['React.js','Express.js','Passport.js','JWT'],'https://sparkywarehouse.com.au/indexMain'],
['Sparky CRM','nd','A CRM for warehouse and retail teams with customised product workflows that improved efficiency by 30%.',['React.js','Node.js','SQL'],'https://cms.sparkywarehouse.com.au/login'],
['POS System','nx','A point-of-sale system with real-time inventory and automated vouchers that lifted warehouse sales efficiency by 15%.',['Next.js','Redux','AWS','MySQL'],'https://pos-front.jsuite.in'],
['Cyrus System','nx','A Cyrus system with real-time inventory and automated vouchers that lifted warehouse and manage orders',['Next.js','GraphQL','AWS','MySQL'],'https://portal.cyrusretail.com.au/auth/signin/'],
['Koala Living','nx','An e-commerce website for home and living products, built for fast browsing and smooth checkout.',['React.js','Node.js','E-commerce'],'https://koalaliving.com.au'],
['Book-A-Mover','rn','A booking app in the logistics suite that connects customers with movers and keeps every request organised.',['React Native','Node.js','MongoDB'],'https://crm.bookamover.com.au'],
['Live Dekho','rn','The Live Camera Monitoring System is a real-time surveillance and governance tool operated by the Rajasthan Skill & Livelihoods Development Corporation (RSLDC) to monitor its skill development centers across Rajasthan.',['React', 'Next.js','Node.js','PostGrace'],'https://liversldc.in'],

]