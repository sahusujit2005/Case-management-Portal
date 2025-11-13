-- Supreme Court
INSERT INTO court (name, type, state, latitude, longitude) VALUES 
('Supreme Court of India', 'Supreme', 'Delhi', 28.6143, 77.1991);

-- High Courts
INSERT INTO court (name, type, state, latitude, longitude) VALUES
('Delhi High Court', 'High', 'Delhi', 28.6304, 77.2193),
('Allahabad High Court', 'High', 'Uttar Pradesh', 25.4358, 81.8463),
('Patna High Court', 'High', 'Bihar', 25.6096, 85.1234),
('Rajasthan High Court - Jodhpur', 'High', 'Rajasthan', 26.2389, 73.0243),
('Madras High Court', 'High', 'Tamil Nadu', 13.0839, 80.2700),
('Bombay High Court', 'High', 'Maharashtra', 18.9398, 72.8355),
('Kolkata High Court', 'High', 'West Bengal', 22.5726, 88.3639),
('Gujarat High Court', 'High', 'Gujarat', 23.0339, 72.5850),
('Punjab and Haryana High Court', 'High', 'Punjab', 30.7333, 76.7794),
('Kerala High Court', 'High', 'Kerala', 9.9312, 76.2673),
('Madhya Pradesh High Court', 'High', 'Madhya Pradesh', 23.1793, 79.9864);

-- District Courts (sample from each state)
INSERT INTO court (name, type, state, latitude, longitude) VALUES
('Lucknow District Court', 'District', 'Uttar Pradesh', 26.8467, 80.9462),
('Patna District Court', 'District', 'Bihar', 25.5941, 85.1376),
('Jaipur District Court', 'District', 'Rajasthan', 26.9124, 75.7873),
('Chennai District Court', 'District', 'Tamil Nadu', 13.0827, 80.2707),
('Mumbai District Court', 'District', 'Maharashtra', 19.0760, 72.8777),
('Kolkata District Court', 'District', 'West Bengal', 22.5726, 88.3639),
('Ahmedabad District Court', 'District', 'Gujarat', 23.0225, 72.5714),
('Ludhiana District Court', 'District', 'Punjab', 30.9010, 75.8573),
('Kochi District Court', 'District', 'Kerala', 9.9312, 76.2673),
('Bhopal District Court', 'District', 'Madhya Pradesh', 23.2599, 77.4126),
('Delhi District Court', 'District', 'Delhi', 28.7041, 77.1025);

INSERT INTO court (name, type, state, latitude, longitude) VALUES
('Varanasi District Court', 'District', 'Uttar Pradesh', 25.3176, 82.9739),
('Gorakhpur District Court', 'District', 'Uttar Pradesh', 26.7606, 83.3732),
('Gaya District Court', 'District', 'Bihar', 24.7955, 85.0002),
('Bhagalpur District Court', 'District', 'Bihar', 25.2500, 87.0167),
('Udaipur District Court', 'District', 'Rajasthan', 24.5854, 73.7125),
('Kota District Court', 'District', 'Rajasthan', 25.2138, 75.8648),
('Coimbatore District Court', 'District', 'Tamil Nadu', 11.0168, 76.9558),
('Madurai District Court', 'District', 'Tamil Nadu', 9.9252, 78.1198),
('Nagpur District Court', 'District', 'Maharashtra', 21.1458, 79.0882),
('Pune District Court', 'District', 'Maharashtra', 18.5204, 73.8567),
('Howrah District Court', 'District', 'West Bengal', 22.5958, 88.2636),
('Siliguri District Court', 'District', 'West Bengal', 26.7271, 88.3953),
('Surat District Court', 'District', 'Gujarat', 21.1702, 72.8311),
('Rajkot District Court', 'District', 'Gujarat', 22.3039, 70.8022),
('Amritsar District Court', 'District', 'Punjab', 31.6340, 74.8723),
('Jalandhar District Court', 'District', 'Punjab', 31.3260, 75.5762),
('Thiruvananthapuram District Court', 'District', 'Kerala', 8.5241, 76.9366),
('Thrissur District Court', 'District', 'Kerala', 10.5276, 76.2144),
('Indore District Court', 'District', 'Madhya Pradesh', 22.7196, 75.8577),
('Jabalpur District Court', 'District', 'Madhya Pradesh', 23.1815, 79.9864);

INSERT INTO court (name, type, state, latitude, longitude) VALUES
-- Haryana
('Gurgaon District Court', 'District', 'Haryana', 28.4595, 77.0266),
('Faridabad District Court', 'District', 'Haryana', 28.4089, 77.3178),

-- Jharkhand
('Ranchi District Court', 'District', 'Jharkhand', 23.3441, 85.3096),
('Jamshedpur District Court', 'District', 'Jharkhand', 22.8046, 86.2029),

-- Chhattisgarh
('Raipur District Court', 'District', 'Chhattisgarh', 21.2514, 81.6296),
('Bilaspur District Court', 'District', 'Chhattisgarh', 22.0796, 82.1392),

-- Assam
('Guwahati District Court', 'District', 'Assam', 26.1445, 91.7362),
('Dibrugarh District Court', 'District', 'Assam', 27.4728, 94.9120),

-- Odisha
('Cuttack District Court', 'District', 'Odisha', 20.4625, 85.8828),
('Bhubaneswar District Court', 'District', 'Odisha', 20.2961, 85.8245),

-- Himachal Pradesh
('Shimla District Court', 'District', 'Himachal Pradesh', 31.1048, 77.1734),
('Mandi District Court', 'District', 'Himachal Pradesh', 31.5892, 76.9182),

-- Telangana
('Hyderabad District Court', 'District', 'Telangana', 17.3850, 78.4867),
('Warangal District Court', 'District', 'Telangana', 17.9784, 79.5941),

-- Andhra Pradesh
('Vijayawada District Court', 'District', 'Andhra Pradesh', 16.5062, 80.6480),
('Visakhapatnam District Court', 'District', 'Andhra Pradesh', 17.6868, 83.2185);
INSERT INTO court (name, type, state, latitude, longitude) VALUES
('Bhopal High Court', 'HIGH', 'MADHYA PRADESH', 23.2599, 77.4126),
('Indore District Court', 'DISTRICT', 'MADHYA PRADESH', 22.7196, 75.8577);



-- 1) Thana
INSERT INTO thana 
  (id, name, district, state, officer_in_charge, phone)
VALUES
  (1, 'Piplani Thana', 'Bhopal', 'Madhya Pradesh', 'Rajesh Yadav', '9876543210');

-- 2) LocationForThana
INSERT INTO location_for_thana
  (id, village, city, district, state, pincode, full_address, landmark, latitude, longitude, thana_id)
VALUES
  (1,
   'Anand Nagar', 'Bhopal', 'Bhopal', 'Madhya Pradesh', '462021',
   'Near Anand Nagar Market, Raisen Road',
   'Opposite Anand Nagar School',
   23.2599, 77.4126,
   1);

-- 3) Chowki under Piplani Thana
INSERT INTO chowki
  (id, name, village, district, state, phone, officer_in_charge, thana_id)
VALUES
  (1,
   'Anand Nagar Chowki', 'Anand Nagar', 'Bhopal', 'Madhya Pradesh',
   '9876501234', 'Suresh Kumar',
   1);

-- 4) Officers
--  a) Inspector at Thana level
INSERT INTO officer 
  (id, name, role, thana_id, chowki_id)
VALUES
  (1, 'Amit Sharma', 'INSPECTOR', 1, NULL);

--  b) Sub-Inspector assigned to the Chowki
INSERT INTO officer 
  (id, name, role, thana_id, chowki_id)
VALUES
  (2, 'Suresh Kumar', 'SUB_INSPECTOR', NULL, 1);

--  c) Constable who can serve both Thana & Chowki
INSERT INTO officer 
  (id, name, role, thana_id, chowki_id)
VALUES
  (3, 'Mohan Singh', 'CONSTABLE', 1, 1);
