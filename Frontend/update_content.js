const fs = require('fs');
const path = require('path');
const dir = 'e:/websites/VillageLink/Frontend';

// Update explore.html
let explore = fs.readFileSync(path.join(dir, 'explore.html'), 'utf8');
explore = explore.replace('<h1 class="font-serif display-4 fw-bold mb-0">Explore</h1>', '<h1 class="font-serif display-4 fw-bold mb-0">Explore Vanukuru</h1>');
explore = explore.replace('Discover local businesses, services, and places.', 'Discover the places, people, services, businesses and opportunities that make Vanukuru a connected community.');
fs.writeFileSync(path.join(dir, 'explore.html'), explore);

// Update businesses.html
let businesses = fs.readFileSync(path.join(dir, 'businesses.html'), 'utf8');
businesses = businesses.replace('<h1 class="font-serif display-5 fw-bold text-dark mb-2">Local Businesses</h1>', '<h1 class="font-serif display-5 fw-bold text-dark mb-2">Businesses in Vanukuru</h1>');
businesses = businesses.replace('<p class="lead text-secondary">Find shops, restaurants and commerce.</p>', '<p class="lead text-secondary">Find local shops, businesses and service providers that support everyday life across Vanukuru.</p>');
fs.writeFileSync(path.join(dir, 'businesses.html'), businesses);

// Update services.html
let services = fs.readFileSync(path.join(dir, 'services.html'), 'utf8');
services = services.replace('<h1 class="font-serif display-5 fw-bold text-dark mb-2">Essential Services</h1>', '<h1 class="font-serif display-5 fw-bold text-dark mb-2">Services in Vanukuru</h1>');
services = services.replace('<p class="lead text-secondary">Healthcare, transport, repair & more.</p>', '<p class="lead text-secondary">Find useful services for homes, farms, businesses and everyday community needs.</p>');
fs.writeFileSync(path.join(dir, 'services.html'), services);

// Update places.html
let places = fs.readFileSync(path.join(dir, 'places.html'), 'utf8');
places = places.replace('<h1 class="font-serif display-5 fw-bold text-dark mb-2">Important Places</h1>', '<h1 class="font-serif display-5 fw-bold text-dark mb-2">Places in Vanukuru</h1>');
places = places.replace('<p class="lead text-secondary">Schools, temples, health centres.</p>', '<p class="lead text-secondary">Explore important places, community spaces and destinations around Vanukuru.</p>');
fs.writeFileSync(path.join(dir, 'places.html'), places);

// Update events.html
let events = fs.readFileSync(path.join(dir, 'events.html'), 'utf8');
events = events.replace('<h1 class="font-serif display-5 fw-bold text-dark mb-2">Local Events</h1>', '<h1 class="font-serif display-5 fw-bold text-dark mb-2">Events in Vanukuru</h1>');
events = events.replace("<p class=\"lead text-secondary\">See what's happening around the village.</p>", "<p class=\"lead text-secondary\">Stay connected with activities, gatherings and events happening around the village.</p>");
fs.writeFileSync(path.join(dir, 'events.html'), events);

// Update notices.html
let notices = fs.readFileSync(path.join(dir, 'notices.html'), 'utf8');
notices = notices.replace('<h1 class="font-serif display-5 fw-bold text-dark mb-2">Village Notices</h1>', '<h1 class="font-serif display-5 fw-bold text-dark mb-2">Vanukuru Notices</h1>');
notices = notices.replace('<p class="lead text-secondary">Important announcements and updates.</p>', '<p class="lead text-secondary\">Stay informed about announcements and important information shared with the community.</p>');
fs.writeFileSync(path.join(dir, 'notices.html'), notices);

// Update jobs.html
let jobs = fs.readFileSync(path.join(dir, 'jobs.html'), 'utf8');
jobs = jobs.replace('<h1 class="font-serif display-5 fw-bold text-dark mb-2">Local Jobs</h1>', '<h1 class="font-serif display-5 fw-bold text-dark mb-2">Jobs & Opportunities</h1>');
jobs = jobs.replace('<p class="lead text-secondary">Employment opportunities near you.</p>', '<p class="lead text-secondary">Explore local employment and work opportunities available in and around Vanukuru.</p>');
fs.writeFileSync(path.join(dir, 'jobs.html'), jobs);

// Update facilities.html
let facilities = fs.readFileSync(path.join(dir, 'facilities.html'), 'utf8');
facilities = facilities.replace('<h1 class="font-serif display-5 fw-bold text-dark mb-2">Village Facilities</h1>', '<h1 class="font-serif display-5 fw-bold text-dark mb-2">Facilities in Vanukuru</h1>');
facilities = facilities.replace('<p class="lead text-secondary">Public infrastructure and amenities.</p>', '<p class="lead text-secondary">Find facilities supporting education, healthcare, public services, transport and community life.</p>');
fs.writeFileSync(path.join(dir, 'facilities.html'), facilities);

// Update community.html
let community = fs.readFileSync(path.join(dir, 'community.html'), 'utf8');
community = community.replace('<h1 class="font-serif display-5 fw-bold text-dark mb-2">Community Board</h1>', '<h1 class="font-serif display-5 fw-bold text-dark mb-2">Community of Vanukuru</h1>');
community = community.replace('<p class="lead text-secondary">Connect with neighbors and local groups.</p>', '<p class="lead text-secondary">Stay connected with community activities, updates and the people and places that make village life active.</p>');
fs.writeFileSync(path.join(dir, 'community.html'), community);

// Update education.html
let education = fs.readFileSync(path.join(dir, 'education.html'), 'utf8');
education = education.replace('<h1 class="font-serif display-4 fw-bold mb-0">Education</h1>', '<h1 class="font-serif display-4 fw-bold mb-0">Education in Vanukuru</h1>');
education = education.replace('<p class="lead text-muted">Loading Education information...</p>', '<p class="lead text-muted">Explore educational institutions and learning facilities serving Vanukuru and its surrounding community.</p>');
fs.writeFileSync(path.join(dir, 'education.html'), education);

// Update health.html
let health = fs.readFileSync(path.join(dir, 'health.html'), 'utf8');
health = health.replace('<h1 class="font-serif display-4 fw-bold mb-0">Health</h1>', '<h1 class="font-serif display-4 fw-bold mb-0">Health & Healthcare</h1>');
health = health.replace('<p class="lead text-muted">Loading Health information...</p>', '<p class="lead text-muted">Find healthcare facilities, medical services and important health-related contacts available through the VillageLink directory.</p>');
fs.writeFileSync(path.join(dir, 'health.html'), health);

// Update transport.html
let transport = fs.readFileSync(path.join(dir, 'transport.html'), 'utf8');
transport = transport.replace('<h1 class="font-serif display-4 fw-bold mb-0">Transport</h1>', '<h1 class="font-serif display-4 fw-bold mb-0">Transport & Connectivity</h1>');
transport = transport.replace('<p class="lead text-muted">Loading Transport information...</p>', '<p class="lead text-muted">Vanukuru is located within convenient reach of Penamaluru and Vijayawada, connecting the village with nearby urban and regional destinations.<br><br>Approximately 7 km from Penamaluru Mandal headquarters.<br>Approximately 12 km from Vijayawada.</p>');
fs.writeFileSync(path.join(dir, 'transport.html'), transport);

// Empty States in JS (No Item Selected to No businesses have been added yet etc)
let mainJs = fs.readFileSync(path.join(dir, 'js', 'main.js'), 'utf8');
mainJs = mainJs.replace(/emptyMsg = "No information available right now."/g, 'emptyMsg = "No records have been added yet."');
fs.writeFileSync(path.join(dir, 'js', 'main.js'), mainJs);

console.log('Update Complete');
