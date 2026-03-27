export const COLORS = ['#1a73e8','#ea4335','#34a853','#fbbc04','#ab47bc','#ef6c00','#00838f','#c62828','#2e7d32','#1565c0'];

export const colorFor = name => COLORS[(name.charCodeAt(0) + (name.charCodeAt(1)||0)) % COLORS.length];

export const SEED = [
  { id:1, first:'Aarav',   last:'Patel',     email:'aarav.patel@gmail.com',   phone:'+91 98765 43210', company:'Infosys',     label:'Home' },
  { id:2, first:'Diya',    last:'Shah',      email:'diya.shah@outlook.com',    phone:'+91 90000 11111', company:'TCS',         label:'Work' },
  { id:3, first:'Rohan',   last:'Mehta',     email:'rohan.mehta@yahoo.com',    phone:'+91 88812 34567', company:'Wipro',       label:'Mobile' },
  { id:4, first:'Priya',   last:'Sharma',    email:'priya.sharma@gmail.com',   phone:'+91 77777 22222', company:'HCL Tech',    label:'Work' },
  { id:5, first:'Kabir',   last:'Singh',     email:'kabir.singh@gmail.com',    phone:'+91 99001 23456', company:'Zomato',      label:'Mobile' },
  { id:6, first:'Ananya',  last:'Gupta',     email:'ananya.g@gmail.com',       phone:'+91 80001 11223', company:'Flipkart',    label:'Home' },
  { id:7, first:'Vivaan',  last:'Joshi',     email:'vivaan.joshi@icloud.com',  phone:'+91 70001 55667', company:'Paytm',       label:'Work' },
  { id:8, first:'Ishaan',  last:'Kumar',     email:'ishaan.k@gmail.com',       phone:'+91 91234 56789', company:'BYJU\'s',     label:'Mobile' },
  { id:9, first:'Saanvi',  last:'Reddy',     email:'saanvi.r@gmail.com',       phone:'+91 82233 44556', company:'Nykaa',       label:'Home' },
  { id:10,first:'Arjun',   last:'Verma',     email:'arjun.v@gmail.com',        phone:'+91 93344 55667', company:'OYO',         label:'Work' },
  { id:11,first:'Meera',   last:'Nair',      email:'meera.nair@gmail.com',     phone:'+91 94455 66778', company:'Swiggy',      label:'Mobile' },
  { id:12,first:'Dev',     last:'Kapoor',    email:'dev.k@outlook.com',        phone:'+91 95566 77889', company:'HDFC Bank',   label:'Work' },
  { id:13,first:'Sneha',   last:'Agarwal',   email:'sneha.a@gmail.com',        phone:'+91 96677 88990', company:'Reliance',    label:'Home' },
  { id:14,first:'Tanvi',   last:'Bhatt',     email:'tanvi.bhatt@gmail.com',    phone:'+91 97788 99001', company:'Sun Pharma',  label:'Mobile' },
  { id:15,first:'Neil',    last:'Malhotra',  email:'neil.m@gmail.com',         phone:'+91 98899 00112', company:'ONGC',        label:'Work' },
];

export const initials = c => (c.first[0] + (c.last ? c.last[0] : '')).toUpperCase();
export const fullName  = c => `${c.first} ${c.last || ''}`.trim();
