import type { Temple } from "@/types";

export const RAW_TEMPLES_CSV = `temple_id,temple_name,state_ut,city_or_area,primary_deity,coastal_category,latitude_approx,longitude_approx,official_reference_url,opening_hours,entry_fee_inr,festival_dates,dress_code_and_rules,accessibility_notes,last_verified_date,verification_status
T0001,Somnath Temple,Gujarat,Prabhas Patan,Shiva,Seaside,20.8880,70.4012,https://www.gujarattourism.com/religious-site.html?cid=3,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0002,Dwarkadhish Temple,Gujarat,Dwarka,Krishna,Coastal_City,22.2376,68.9675,https://www.gujarattourism.com/religious-site.html?cid=3,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0003,Rukmini Devi Temple,Gujarat,Dwarka,Rukmini,Coastal_City,22.2440,68.9670,https://www.gujarattourism.com/religious-site.html?cid=3,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0004,Bhalka Tirth,Gujarat,Near Veraval,Krishna,Coastal_Region,20.8888,70.4015,https://www.gujarattourism.com/religious-site.html?cid=3,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0005,Nageshwar Jyotirlinga Temple,Gujarat,Near Dwarka,Shiva,Coastal_Region,22.4110,68.9670,https://www.gujarattourism.com/religious-site.html?cid=3,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0006,Bhadkeshwar Mahadev Temple,Gujarat,Dwarka,Shiva,Seaside,22.2430,68.9600,https://www.gujarattourism.com/religious-site.html?cid=3,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0007,Koteshwar Mahadev Temple,Gujarat,Kutch,Shiva,Coastal_Region,23.7050,68.5240,https://www.gujarattourism.com/religious-site.html?cid=3,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0008,Harsiddhi Mata Temple,Gujarat,Miyani region,Harsiddhi,Coastal_Region,,,https://www.gujarattourism.com/religious-site.html?cid=3,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0009,Ganpatipule Ganpati Temple,Maharashtra,"Ganpatipule, Ratnagiri",Ganesha,Seaside,17.1448,73.2666,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0010,Kunkeshwar Temple,Maharashtra,"Kunkeshwar, Sindhudurg",Shiva,Seaside,16.3550,73.4000,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0011,Babulnath Temple,Maharashtra,Mumbai,Shiva,Coastal_City,18.9580,72.8060,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0012,Siddhivinayak Temple,Maharashtra,Mumbai,Ganesha,Coastal_City,19.0169,72.8305,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0013,Walkeshwar Temple,Maharashtra,Mumbai,Shiva,Coastal_City,18.9470,72.7950,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0014,Mumba Devi Temple,Maharashtra,Mumbai,Mumba Devi,Coastal_City,18.9500,72.8290,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0015,Harihareshwar Temple,Maharashtra,"Harihareshwar, Raigad",Shiva,Coastal_Region,17.9930,73.0180,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0016,Vyadeshwar Temple,Maharashtra,"Guhagar, Ratnagiri",Shiva,Coastal_Region,17.4840,73.1930,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0017,Redi Ganpati Temple,Maharashtra,"Redi, Sindhudurg",Ganesha,Coastal_Region,15.7300,73.6500,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0018,Keshavraj Temple,Maharashtra,"Asud, Dapoli region",Vishnu,Coastal_Region,17.8000,73.1800,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0019,Shree Mangueshi Temple,Goa,Mangeshi,Shiva,Coastal_State,15.5000,73.9600,https://goatourism.gov.in/temples/,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0020,Shree Shantadurga Temple,Goa,Kavlem,Shantadurga,Coastal_State,15.4430,73.9580,https://goatourism.gov.in/temples/,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0021,Shri Saptakoteshwar Temple,Goa,Narve,Shiva,Coastal_State,15.5900,73.9000,https://goatourism.gov.in/temples/,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0022,Mahadev Temple,Goa,Tambdi Surla,Shiva,Coastal_Hinterland,15.4160,74.2300,https://goatourism.gov.in/temples/,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0023,Mahalasa Narayani Temple,Goa,Mardol,Mahalasa Narayani,Coastal_State,15.4430,73.9580,https://goatourism.gov.in/temples/,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0024,Shri Mahalakshmi Temple,Goa,Bandora,Mahalakshmi,Coastal_State,15.4100,73.9700,https://goatourism.gov.in/temples/,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0025,Shri Ramnath Temple,Goa,Bandivade,Ramnath,Coastal_State,15.4300,73.9700,https://goatourism.gov.in/temples/,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0026,Shri Mallikarjun Temple,Goa,Canacona,Mallikarjun,Coastal_Region,14.9800,74.0500,https://goatourism.gov.in/temples/,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0027,Murudeshwar Temple,Karnataka,Murudeshwar,Shiva,Seaside,14.0947,74.4845,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0028,Mahabaleshwar Temple,Karnataka,Gokarna,Shiva,Coastal_Region,14.5430,74.3180,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0029,Maha Ganapati Temple,Karnataka,Gokarna,Ganesha,Coastal_Region,14.5430,74.3180,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0030,Sri Krishna Matha,Karnataka,Udupi,Krishna,Coastal_City,13.3409,74.7421,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0031,Anantheshwara Temple,Karnataka,Udupi,Shiva,Coastal_City,13.3410,74.7420,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0032,Kollur Mookambika Temple,Karnataka,Kollur,Mookambika,Coastal_Hinterland,13.8634,74.8160,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0033,Idagunji Mahaganapati Temple,Karnataka,Honnavar region,Ganesha,Coastal_Region,14.4300,74.4500,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0034,Anegudde Vinayaka Temple,Karnataka,Kumbashi,Ganesha,Coastal_Region,13.6000,74.7000,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0035,Mangaladevi Temple,Karnataka,Mangaluru,Mangaladevi,Coastal_City,12.8570,74.8420,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0036,Kudroli Gokarnatheshwara Temple,Karnataka,Mangaluru,Shiva,Coastal_City,12.8700,74.8440,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0037,Kadri Manjunath Temple,Karnataka,Mangaluru,Manjunatha,Coastal_City,12.8770,74.8580,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0038,Sree Padmanabhaswamy Temple,Kerala,Thiruvananthapuram,Vishnu,Coastal_City,8.4820,76.9430,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0039,Attukal Bhagavathy Temple,Kerala,Thiruvananthapuram,Bhagavathy,Coastal_City,8.4790,76.9570,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0040,Janardanaswamy Temple,Kerala,Varkala,Vishnu,Coastal_Region,8.7370,76.7160,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0041,Parasurama Temple,Kerala,Thiruvallam,Parasurama,Coastal_Region,8.4440,76.9660,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0042,Ambalappuzha Sri Krishna Temple,Kerala,Alappuzha,Krishna,Coastal_Region,9.3850,76.3690,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0043,Mannarasala Sree Nagaraja Temple,Kerala,Haripad region,Nagaraja,Coastal_Hinterland,9.2800,76.4600,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0044,Guruvayur Sri Krishna Temple,Kerala,Guruvayur,Krishna,Coastal_Hinterland,10.5940,76.0400,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0045,Thriprayar Sree Rama Temple,Kerala,Thriprayar,Rama,Coastal_Region,10.4200,76.1100,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0046,Kodungallur Bhagavathy Temple,Kerala,Kodungallur,Bhagavathy,Coastal_Region,10.2200,76.2000,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0047,Ernakulam Shiva Temple,Kerala,Kochi,Shiva,Coastal_City,9.9810,76.2860,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0048,Tali Shiva Temple,Kerala,Kozhikode,Shiva,Coastal_City,11.2500,75.7800,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0049,Parassinikadavu Muthappan Temple,Kerala,Kannur,Muthappan,Coastal_Region,11.9700,75.3900,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0050,Ananthapura Lake Temple,Kerala,Kasaragod,Ananthapadmanabha,Coastal_Hinterland,12.5900,74.9700,https://www.keralatourism.org/topic/temple,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0051,Shore Temple,Tamil Nadu,Mahabalipuram,Shiva and Vishnu,Seaside,12.6169,80.1995,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0052,Tiruchendur Murugan Temple,Tamil Nadu,Tiruchendur,Murugan,Seaside,8.4970,78.1200,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0053,Ramanathaswamy Temple,Tamil Nadu,Rameswaram,Shiva,Island,9.2881,79.3174,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0054,Kanyakumari Bhagavathy Amman Temple,Tamil Nadu,Kanyakumari,Bhagavathy,Seaside,8.0780,77.5410,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0055,Adi Jagannatha Perumal Temple,Tamil Nadu,Thiruppullani,Vishnu,Coastal_Region,9.3500,78.8300,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0056,Sikkal Singaravelan Temple,Tamil Nadu,"Sikkal, Nagapattinam region",Murugan,Coastal_Region,10.7700,79.7400,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0057,Soundararaja Perumal Temple,Tamil Nadu,Nagapattinam,Vishnu,Coastal_City,10.7650,79.8430,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0058,Kayarohanaswami Temple,Tamil Nadu,Nagapattinam,Shiva,Coastal_City,10.7650,79.8430,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0059,Nataraja Temple,Tamil Nadu,Chidambaram,Shiva,Coastal_Region,11.3990,79.6930,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0060,Kapaleeshwarar Temple,Tamil Nadu,Chennai,Shiva,Coastal_City,13.0330,80.2700,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0061,Parthasarathy Temple,Tamil Nadu,Chennai,Krishna,Coastal_City,13.0560,80.2750,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0062,Marundeeswarar Temple,Tamil Nadu,"Thiruvanmiyur, Chennai",Shiva,Coastal_City,12.9840,80.2590,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0063,Vedaranyeswarar Temple,Tamil Nadu,Vedaranyam,Shiva,Coastal_Region,10.3700,79.8500,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0064,Shree Jagannath Temple,Odisha,Puri,Jagannath,Coastal_City,19.8048,85.8179,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0065,Konark Sun Temple,Odisha,Konark,Surya,Coastal_Region,19.8876,86.0945,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0066,Lokanath Temple,Odisha,Puri,Shiva,Coastal_City,19.7950,85.8250,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0067,Gundicha Temple,Odisha,Puri,Jagannath,Coastal_City,19.8130,85.8310,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0068,Vimala Temple,Odisha,Puri,Vimala,Coastal_City,19.8048,85.8179,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0069,Sakshi Gopal Temple,Odisha,Satyabadi,Krishna,Coastal_Region,19.8500,85.8200,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0070,Alarnath Temple,Odisha,Brahmagiri,Vishnu,Coastal_Region,19.8000,85.6500,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0071,Chandaneswar Temple,Odisha,Balasore district,Shiva,Coastal_Region,21.6500,87.5000,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0072,Akhandalamani Temple,Odisha,"Aradi, Bhadrak",Shiva,Coastal_Region,20.9000,86.6000,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0073,Tara Tarini Temple,Odisha,Ganjam district,Tara Tarini,Coastal_Hinterland,19.4800,84.8900,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0074,Ramachandi Temple,Odisha,Near Konark,Ramachandi,Seaside,19.8500,86.1200,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0075,Lingaraj Temple,Odisha,Bhubaneswar,Shiva,Coastal_Hinterland,20.2380,85.8330,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0076,Mukteswar Temple,Odisha,Bhubaneswar,Shiva,Coastal_Hinterland,20.2460,85.8330,https://apps.odishatourism.gov.in/tour/temple-tour-in-odisha,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0077,Kapil Muni Temple,West Bengal,"Gangasagar, Sagar Island",Kapil Muni,Island,21.6500,88.0700,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0078,Bargabhima Temple,West Bengal,Tamluk,Bargabhima,Coastal_Hinterland,22.3000,87.9200,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0079,Manakula Vinayagar Temple,Puducherry,Puducherry,Ganesha,Coastal_City,11.9340,79.8350,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0080,Vedapureeswarar Temple,Puducherry,Puducherry,Shiva,Coastal_City,11.9340,79.8350,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0081,Varadaraja Perumal Temple,Puducherry,Puducherry,Vishnu,Coastal_City,11.9340,79.8350,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0082,Karaikal Ammaiyar Temple,Puducherry,Karaikal,Karaikal Ammaiyar,Coastal_City,10.9250,79.8380,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0083,Thirunallar Saniswaran Temple,Puducherry,"Thirunallar, Karaikal",Shani,Coastal_Region,10.9200,79.8000,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0084,Gangeshwar Mahadev Temple,Dadra and Nagar Haveli and Daman and Diu,Diu,Shiva,Seaside,20.7140,70.9200,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0085,Somnath Mahadev Temple,Dadra and Nagar Haveli and Daman and Diu,Daman,Shiva,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,Starter reference; verify coordinates and details before production
T0086,"Shri Krishna Temple, Bet Dwarka",Gujarat,Bet Dwarka,Krishna,Island,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0087,Shri Gita Mandir,Gujarat,Dwarka,Krishna,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0088,Shri Swaminarayan Mandir,Gujarat,Dwarka,Swaminarayan,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0089,Madhavpur Ghed Temple,Gujarat,"Madhavpur, Porbandar region",Krishna,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0090,Sudama Mandir,Gujarat,Porbandar,Sudama/Krishna,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0091,Kirti Mandir,Gujarat,Porbandar,Krishna-related memorial site,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0092,Bileshwar Mahadev Temple,Gujarat,Porbandar district,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0093,Kadia Dungar Buddhist Caves and shrine area,Gujarat,Bharuch region,Buddhist heritage,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0094,Kanakeshwar Devasthan,Maharashtra,Alibaug region,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0095,Birla Mandir (Walkeshwar/Birla temple area),Maharashtra,Mumbai,Various,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0096,Shri Varadvinayak Temple,Maharashtra,"Mahad, Raigad",Ganesha,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0097,Ballaleshwar Pali Ganpati Temple,Maharashtra,"Pali, Raigad",Ganesha,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0098,Siddhivinayak Temple,Maharashtra,Siddhatek region,Ganesha,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0099,Shri Kshetra Parshuram,Maharashtra,Chiplun region,Parshurama,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0100,Durgadevi Temple,Maharashtra,"Murud, Raigad",Durga,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0101,Kadyavarcha Ganpati Temple,Maharashtra,"Anjarle, Ratnagiri",Ganesha,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0102,Suvarnadurg-area local temple sites,Maharashtra,"Harnai, Ratnagiri",Various,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0103,Bhavani Temple,Maharashtra,Kunkeshwar region,Bhavani,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0104,Shri Dev Bodgeshwar Temple,Goa,Mapusa,Bodgeshwar,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0105,Shri Damodar Temple,Goa,Zambaulim,Damodar,Coastal_State,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0106,Shri Nagesh Temple,Goa,Bandora,Nagesh,Coastal_State,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0107,Shri Lakshmi Narasimha Temple,Goa,Veling,Narasimha,Coastal_State,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0108,Shri Devaki Krishna Ravalnath Temple,Goa,Marcel,Krishna,Coastal_State,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0109,Shri Chandreshwar Bhutnath Temple,Goa,Paroda,Chandreshwar,Coastal_State,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0110,Shri Mahalaxmi Temple,Goa,Panaji,Mahalakshmi,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0111,Shri Hanuman Temple,Goa,Mapusa,Hanuman,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0112,Sri Venkataramana Temple,Karnataka,Mangaluru,Venkataramana,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0113,Sharavu Mahaganapathi Temple,Karnataka,Mangaluru,Ganesha,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0114,Sri Venkatramana Temple,Karnataka,Karkala,Venkataramana,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0115,Sri Amruteshwara Temple,Karnataka,"Kota, Udupi district",Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0116,Shri Mahalingeshwara Temple,Karnataka,Bantwal,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0117,Shri Durgaparameshwari Temple,Karnataka,"Bappanadu, Mulki",Durga,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0118,Sri Vishnumurthy Temple,Karnataka,"Kulai, Mangaluru",Vishnu,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0119,Shri Rajarajeshwari Temple,Karnataka,Polali,Rajarajeshwari,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0120,Shri Karinjeshwara Temple,Karnataka,"Karinja, Bantwal",Shiva/Parvati,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0121,Shri Kukke Subramanya Temple,Karnataka,"Subramanya, Dakshina Kannada",Subramanya,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0122,Shri Dharmasthala Manjunatha Temple,Karnataka,Dharmasthala,Manjunatha,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0123,Shri Sowthadka Mahaganapathi Temple,Karnataka,Kokkada region,Ganesha,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0124,Shri Venkataramana Temple,Karnataka,Kundapura,Venkataramana,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0125,Sree Parassurama Swamy Temple,Kerala,Thiruvallam,Parasurama,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0126,Oachira Parabrahma Temple,Kerala,"Oachira, Kollam/Alappuzha region",Parabrahma,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0127,Sree Mahadeva Temple,Kerala,Ettumanoor region,Shiva,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0128,Thiruvanchikulam Mahadeva Temple,Kerala,Kodungallur,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0129,Sree Kurumba Bhagavathy Temple,Kerala,Kodungallur,Bhagavathy,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0130,Chengannur Mahadeva Temple,Kerala,Alappuzha region,Shiva/Parvati,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0131,Sree Krishna Temple,Kerala,Thodupuzha region,Krishna,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0132,Thirumandhamkunnu Bhagavathy Temple,Kerala,"Angadipuram, Malappuram",Bhagavathy,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0133,Kottiyoor Temple,Kerala,Kannur district,Shiva,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0134,Sree Rajarajeswara Temple,Kerala,Taliparamba,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0135,Sree Andalurkavu Temple,Kerala,"Dharmadam, Kannur",Rama-related tradition,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0136,Sree Peralassery Temple,Kerala,"Peralassery, Kannur",Subramanya,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0137,Sree Thiruvangad Temple,Kerala,Thalassery,Rama,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0138,Sri Ekambareswarar Temple,Tamil Nadu,Kanchipuram,Shiva,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0139,Sri Varadaraja Perumal Temple,Tamil Nadu,Kanchipuram,Vishnu,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0140,Sri Kamakshi Amman Temple,Tamil Nadu,Kanchipuram,Kamakshi,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0141,Sri Devanathaswamy Temple,Tamil Nadu,"Thiruvahindrapuram, Cuddalore region",Vishnu,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0142,Pataleeswarar Temple,Tamil Nadu,Cuddalore,Shiva,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0143,Thillai Kali Amman Temple,Tamil Nadu,Chidambaram,Kali,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0144,Sri Naganathaswamy Temple,Tamil Nadu,Keezhaperumpallam region,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0145,Sri Vedaranyeswarar Temple,Tamil Nadu,Vedaranyam,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0146,Sri Agastheeswarar Temple,Tamil Nadu,"Agastheeswaram, Kanyakumari",Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0147,Suchindram Thanumalayan Temple,Tamil Nadu,"Suchindram, Kanyakumari region",Trimurti,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0148,Mandaikadu Bhagavathi Amman Temple,Tamil Nadu,"Mandaikadu, Kanyakumari",Bhagavathy,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0149,Nellaiappar Temple,Tamil Nadu,Tirunelveli coastal hinterland,Shiva,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0150,Sri Subramanya Swamy Temple,Tamil Nadu,Tiruchendur,Murugan,Seaside,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0151,Uppiliappan Temple,Tamil Nadu,Thirunageswaram/Kumbakonam region,Vishnu,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0152,Sri Venkateswara Swamy Temple,Andhra Pradesh,Dwaraka Tirumala region,Venkateswara,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0153,Sri Someswara Janardhana Swamy Temple,Andhra Pradesh,Bhimavaram region,Shiva/Vishnu,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0154,Sri Bhimeswara Swamy Temple,Andhra Pradesh,Draksharamam,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0155,Sri Kumararama Bhimeswara Swamy Temple,Andhra Pradesh,Samalkot,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0156,Sri Ksheera Rama Lingeswara Swamy Temple,Andhra Pradesh,Palakollu,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0157,Sri Someswara Swamy Temple,Andhra Pradesh,"Gunupudi, Bhimavaram",Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0158,Sri Veereswara Swamy Temple,Andhra Pradesh,"Muramalla, Konaseema",Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0159,Sri Vigneswara Swamy Temple,Andhra Pradesh,"Ainavilli, Konaseema",Ganesha,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0160,Sri Jaganmohini Kesava Swamy Temple,Andhra Pradesh,"Ryali, Konaseema",Vishnu,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0161,Sri Someswara Swamy Temple,Andhra Pradesh,"Kotipalli, Konaseema",Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0162,Sri Lakshmi Narasimha Swamy Temple,Andhra Pradesh,Antarvedi,Narasimha,Estuary_River,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0163,Sri Suryanarayana Swamy Temple,Andhra Pradesh,"Arasavilli, Srikakulam",Surya,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0164,Sri Kurmanatha Temple,Andhra Pradesh,"Srikurmam, Srikakulam",Kurma/Vishnu,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0165,Sri Chengalamma Parameswari Temple,Andhra Pradesh,Sullurupeta,Chengalamma,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0166,Sri Bhavanarayana Swamy Temple,Andhra Pradesh,Bapatla region,Vishnu,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0167,Sakshigopal Temple,Odisha,"Satyabadi, Puri district",Krishna,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0168,Baliharachandi Temple,Odisha,Near Puri,Baliharachandi,Seaside,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0169,Chandrabhaga-area local shrines,Odisha,Konark coast,Various,Seaside,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0170,Nilakantheswar Temple,Odisha,Puri district,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0171,Maa Mangala Temple,Odisha,"Kakatpur, Puri district",Mangala,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0172,Astaranga-area local temples,Odisha,"Astaranga, Puri district",Various,Seaside,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0173,Biraja Temple,Odisha,Jajpur,Biraja,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0174,Gopinath Temple,Odisha,Sakhigopal region,Krishna,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0175,Baba Akhandalamani Temple,Odisha,"Aradi, Bhadrak",Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0176,Maa Tarini Temple,Odisha,Ghatgaon; inland extension,Tarini,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0177,Dakshineswar Kali Temple,West Bengal,Kolkata region,Kali,Estuary_River,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0178,Kalighat Kali Temple,West Bengal,Kolkata,Kali,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0179,Tarakeswar Temple,West Bengal,Hooghly region,Shiva,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0180,Hangseshwari Temple,West Bengal,"Bansberia, Hooghly",Hangseshwari,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0181,Kapil Muni Ashram shrine complex,West Bengal,"Gangasagar, Sagar Island",Kapil Muni,Island,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0182,Jatar Deul Temple,West Bengal,South 24 Parganas,Shiva,Coastal_Hinterland,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0183,Sri Kokilambal Thirukameswarar Temple,Puducherry,Villianur,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0184,Sri Gokilambal Thirukameswarar Temple,Puducherry,Villianur,Shiva,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0185,Sri Varadaraja Perumal Temple,Puducherry,Villianur,Vishnu,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0186,Sri Muthumariamman Temple,Puducherry,Puducherry region,Mariamman,Coastal_City,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0187,Jallandhar Shrine,Dadra and Nagar Haveli and Daman and Diu,Diu,Jallandhar,Coastal_Region,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0188,Chakratirth Beach shrine sites,Dadra and Nagar Haveli and Daman and Diu,Diu,Various,Seaside,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0189,Sri Venkateswara Temple,Andaman and Nicobar Islands,Port Blair region,Venkateswara,Island,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0190,Shri Murugan Temple,Andaman and Nicobar Islands,Port Blair region,Murugan,Island,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"
T0191,Local island shrine records (site name to verify),Lakshadweep,Lakshadweep islands,Various,Island,,,,Verify with official temple administration,Verify; may vary,Varies by year; verify official calendar,Verify official temple rules,Verify locally,Not yet verified,"Additional candidate record; verify name, location and coastal relevance before production"`;

// Curated authentic imagery and rich significance for coastal heritage landmarks
export const CURATED_TEMPLE_ENRICHMENTS: Record<
  string,
  {
    image: string;
    description: string;
    significance: string;
    verifiedDetails?: boolean;
  }
> = {
  T0001: {
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Somnath_temple_Gujarat_India.jpg",
    description:
      "Somnath Temple stands directly on the shores of the Arabian Sea at Prabhas Patan, revered as the first among the twelve holy Jyotirlinga shrines of Lord Shiva.",
    significance:
      "Known as the 'Shrine Eternal', Somnath has been rebuilt several times throughout history. An uninterrupted sea route exists from this coastline all the way to Antarctica, commemorated by the ancient Baan Stambh (Arrow Pillar).",
    verifiedDetails: true,
  },
  T0002: {
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a2/Dwarkadheesh_temple.jpg",
    description:
      "Dwarkadhish Temple (Jagat Mandir) is a magnificent five-story, 72-pillar limestone marvel standing at the meeting point of the Gomti River and Arabian Sea in Dwarka.",
    significance:
      "One of the sacred Char Dham pilgrimage sites, built over Lord Krishna's ancient coastal kingdom of Dwarka. The temple's grand 52-yard flag flutters majestically against the sea breeze.",
    verifiedDetails: true,
  },
  T0003: {
    image: "https://upload.wikimedia.org/wikipedia/commons/0/03/Rukmini_Devi_Temple.JPG",
    description:
      "A richly carved 12th-century shrine dedicated to Lord Krishna's chief consort Rukmini, standing 2 km outside Dwarka town.",
    significance:
      "Famous for its intricate stone-carved panels of dancing nymphs and elephants, reflecting the Solanki architectural tradition of coastal Gujarat.",
    verifiedDetails: true,
  },
  T0005: {
    image: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Nageshwar_Temple.jpg",
    description:
      "One of the 12 sacred Jyotirlingas, featuring a colossal 85-foot statue of Lord Shiva in seated padmasana pose near Dwarka.",
    significance:
      "Revered in the Shiva Purana as Darukavana, signifying divine protection from all poisons and malevolent influences across the sea belt.",
    verifiedDetails: true,
  },
  T0006: {
    image: "https://upload.wikimedia.org/wikipedia/commons/0/0f/Bhadkeshwar_Mahadev_Temple_during_Dwaraka_DWARASPDB_2015_%282%29.jpg",
    description:
      "Bhadkeshwar Mahadev Temple sits on a natural rocky island outcropping in the Arabian Sea at Dwarka, completely surrounded by sea water during high tide.",
    significance:
      "Every monsoon, the rising Arabian Sea tides perform Jalabhishekam directly over the ancient Shivalinga, drawing thousands of coastal pilgrims for sunset prayers.",
    verifiedDetails: true,
  },
  T0009: {
    image: "https://upload.wikimedia.org/wikipedia/commons/2/2d/Ganpatipule_temple.jpg",
    description:
      "Ganpatipule Temple houses a 400-year-old self-manifested (Swayambhu) monolith idol of Lord Ganesha on the pristine silver sands of the Konkan coast.",
    significance:
      "Unlike most Hindu deities that face east, this deity faces west towards the sunset ocean to guard the western shores. Devotees perform circumambulation (Pradakshina) around the entire hill.",
    verifiedDetails: true,
  },
  T0010: {
    image: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Kunakeshwar_temple_1.jpg",
    description:
      "Kunkeshwar Temple, known as the 'Kashi of South Konkan', is a magnificent Shiva temple perched right atop the cliff overlooking Kunkeshwar Beach.",
    significance:
      "Built in 1100 AD by the Yadava dynasty, it combines ancient rock-cut architecture with dramatic sea foam vistas and mango orchard hills.",
    verifiedDetails: true,
  },
  T0012: {
    image: "https://upload.wikimedia.org/wikipedia/commons/d/dd/The_Famous_SiddhiVinayak_Temple.jpg",
    description:
      "Shree Siddhivinayak Temple in Prabhadevi, Mumbai, is a legendary two-century-old temple dedicated to Lord Ganesha, revered by millions of coastal pilgrims.",
    significance:
      "Constructed originally in 1801, its gold-plated sanctum dome and inner sanctum receive devotees from all over the world seeking blessings for new ventures.",
    verifiedDetails: true,
  },
  T0019: {
    image: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Goa_-_Shri_Mangueshi_temple_%2813%29.JPG",
    description:
      "Shree Mangueshi Temple in Priol, Goa, is one of the most prominent Konkani temple complexes, distinguished by its seven-story octagonal Deepastambha (lamp tower).",
    significance:
      "The temple deity Lord Manguesh is an incarnation of Shiva. Its serene water tank (Tirth) and Indo-Portuguese architectural influences create a tranquil ambiance.",
    verifiedDetails: true,
  },
  T0020: {
    image: "https://upload.wikimedia.org/wikipedia/commons/9/93/Shree_Shantadurga_Temple%2C_Donshiwado%2C_Ponda%2C_Goa_vrvbgoa2k24_%2890%29.jpg",
    description:
      "Shree Shantadurga Temple in Kavlem, Goa, is dedicated to the goddess of peace who mediated between Lord Shiva and Lord Vishnu.",
    significance:
      "Built in 1738 during the reign of Maratha ruler Shahu Maharaj, showcasing Goan pyramidal roofs, Roman-arched windows, and an ornate Golden palanquin.",
    verifiedDetails: true,
  },
  T0022: {
    image: "https://upload.wikimedia.org/wikipedia/commons/a/a7/TAMBDI_SURLA_MAHADEV_TEMPLE.jpg",
    description:
      "The 12th-century Mahadev Temple at Tambdi Surla is Goa's oldest standing monument, sculpted in grey-black basalt by Kadamba craftsmen.",
    significance:
      "Hidden in deep Western Ghats forests near the coastal strip, its intricate ceiling panels of lotus rosettes and elephant bas-reliefs remain immaculately preserved.",
    verifiedDetails: true,
  },
  T0027: {
    image: "https://upload.wikimedia.org/wikipedia/commons/4/49/Murudeshwar_Shiva_Statue.jpg",
    description:
      "Murudeshwar Temple sits on Kanduka Hill surrounded on three sides by the waters of the Arabian Sea, featuring the world's second-tallest Shiva statue (123 ft).",
    significance:
      "Houses the sacred Atma-Linga associated with the sage Ravana and Gokarna lore. The 20-story Raja Gopura is equipped with a high-speed elevator offering panoramic 360-degree ocean views.",
    verifiedDetails: true,
  },
  T0028: {
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Gokarna_Temple.jpg",
    description:
      "Mahabaleshwar Temple in Gokarna is an ancient Dravidian-style coastal shrine enshrining the revered Atmalinga of Lord Shiva on Om Beach coast.",
    significance:
      "Considered as holy as Varanasi (Kashi), Gokarna is mentioned in the Ramayana and Mahabharata. Devotees traditionally take a dip in Karwar sea before darshan.",
    verifiedDetails: true,
  },
  T0030: {
    image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Udupi_Krishna_Temple.jpg",
    description:
      "Sri Krishna Matha in Udupi is a world-renowned 13th-century monastery-temple founded by saint Madhvacharya along the coastal belt of Kanara.",
    significance:
      "Devotees worship Lord Krishna through a silver-plated window with nine holes, known as the Navagraha Kindi or Kanakana Kindi, keeping with saint Kanakadasa's legend.",
    verifiedDetails: true,
  },
  T0032: {
    image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Mookambika_Temple%2C_Kollur.jpg",
    description:
      "Kollur Mookambika Temple is an ancient Shakta temple situated in the lush foothills of Kodachadri near the Arabian Sea coast of Karnataka.",
    significance:
      "Enshrines a Jyotirlinga divided by a golden line representing the Trimurtis and the three Divine Mothers, installed by Adi Shankaracharya.",
    verifiedDetails: true,
  },
  T0036: {
    image: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Gokarnanatheshwara_Temple_in_Kudroli.jpg",
    description:
      "Kudroli Gokarnatheshwara Temple in Mangaluru was consecrated in 1912 by Narayana Guru, serving as a beacon of equality and spiritual revival.",
    significance:
      "Renowned for its gleaming golden gopuram, grand marble courtyards, and the vibrant annual Mangalore Dasara festival celebrating the Nava Durgas.",
    verifiedDetails: true,
  },
  T0038: {
    image: "https://upload.wikimedia.org/wikipedia/commons/7/75/Sri_Padmanabhaswamy_Temple.jpg",
    description:
      "Sree Padmanabhaswamy Temple in Thiruvananthapuram is an architectural wonder blending Kerala and Dravidian styles, dedicated to Lord Vishnu in Anantha Shayana posture.",
    significance:
      "One of the 108 Divya Desams, renowned for its golden mural facade, granite corridor with 365 carved pillars, and ancient vaults holding profound cultural heritage.",
    verifiedDetails: true,
  },
  T0039: {
    image: "https://upload.wikimedia.org/wikipedia/commons/d/d1/Attukal_temple.jpg",
    description:
      "Attukal Bhagavathy Temple in Thiruvananthapuram is known worldwide as the 'Sabarimala of Women', famous for the record-setting Attukal Pongala festival.",
    significance:
      "Dedicated to Kannaki, the heroic heroine of the Silappadikaram epic, celebrated for its ornate multi-tiered gopuram and sacred pond.",
    verifiedDetails: true,
  },
  T0040: {
    image: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Janardanaswamy_Temple_Pond.jpg",
    description:
      "Janardanaswamy Temple is a 2000-year-old temple standing on the red cliffs of Varkala, overlooking Papanasam Beach (destroyer of sins).",
    significance:
      "Often referred to as the Dakshin Kashi, the temple is surrounded by sacred mineral water springs and coconut groves where devotees perform ancestral rites.",
    verifiedDetails: true,
  },
  T0042: {
    image: "https://upload.wikimedia.org/wikipedia/commons/7/71/Ambalappuzha_Sree_Krishna_Temple_01.jpg",
    description:
      "Ambalappuzha Sri Krishna Temple is an ancient temple with traditional sloping Kerala roofs, famous across India for its delicious Palpayasam milk pudding.",
    significance:
      "Historic birthplace of the Ottamthullal performing art form created by satirist poet Kunjan Nambiar, intimately linked with Alappuzha backwaters.",
    verifiedDetails: true,
  },
  T0044: {
    image: "https://upload.wikimedia.org/wikipedia/commons/e/eb/Guruvayur_Sree_Krishna_Temple.jpg",
    description:
      "Guruvayur Sri Krishna Temple, known as the 'Bhuloka Vaikuntha', is one of the most venerated pilgrimage destinations in peninsular India.",
    significance:
      "Enshrines Lord Krishna in the standing Chaturbahu form, celebrated for daily Udayastamana Pujas, Krishnanattam dance performances, and sacred ceremonies.",
    verifiedDetails: true,
  },
  T0051: {
    image: "https://upload.wikimedia.org/wikipedia/commons/3/32/Shore_Temple_Mahabalipuram.jpg",
    description:
      "The Shore Temple at Mahabalipuram (Mamallapuram) is an 8th-century granite structural shrine built on the Coromandel Coast of the Bay of Bengal.",
    significance:
      "A UNESCO World Heritage site built under Pallava King Narasimhavarman II. It has withstood sea waves and tsunamis for over twelve centuries.",
    verifiedDetails: true,
  },
  T0052: {
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Tiruchendur_murugan_temple.jpg",
    description:
      "Tiruchendur Murugan Temple is an oceanfront temple located directly on the seashore of the Gulf of Mannar in Tuticorin, dedicated to Lord Murugan.",
    significance:
      "The only seashore shrine among the six sacred abodes (Arupadaiveedu) of Lord Murugan. During the 2004 tsunami, the ocean waters famously receded without breaching the temple compound.",
    verifiedDetails: true,
  },
  T0053: {
    image: "https://upload.wikimedia.org/wikipedia/commons/2/25/Ramanathaswamy_temple_corridor.JPG",
    description:
      "Ramanathaswamy Temple is located on Rameswaram Island in Tamil Nadu, famed for its towering gopurams and the longest temple corridor in the world (1,220 meters).",
    significance:
      "One of the twelve sacred Jyotirlingas, where Lord Rama prayed to Shiva after crossing the sea from Lanka. Pilgrims take holy baths in the 22 sacred teerthams.",
    verifiedDetails: true,
  },
  T0054: {
    image: "https://upload.wikimedia.org/wikipedia/commons/5/59/The_Kanyakumari_temple.jpg",
    description:
      "Bhagavathy Amman Temple is situated at the southernmost tip of peninsular India in Kanyakumari, at the confluence of the Arabian Sea, Indian Ocean, and Bay of Bengal.",
    significance:
      "Over 3000 years old, dedicated to the virgin goddess Kanya Kumari. The diamond nose-ring of the deity is legendary for emitting a brilliant light visible far out to sea.",
    verifiedDetails: true,
  },
  T0059: {
    image: "https://upload.wikimedia.org/wikipedia/commons/2/21/Chidambaram_Temple.jpg",
    description:
      "Thillai Nataraja Temple in Chidambaram is a world-renowned temple celebrating Lord Shiva as the cosmic dancer Nataraja, symbolizing the Akasha (Ether) lingam.",
    significance:
      "Features a 21,600-tile golden sanctum roof and sculpted gateways illustrating all 108 postures of Bharatanatyam classical dance.",
    verifiedDetails: true,
  },
  T0060: {
    image: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Kapaleeswarar_temple.jpg",
    description:
      "Kapaleeshwarar Temple in Mylapore, Chennai, is a celebrated 7th-century Dravidian temple boasting a 37-meter rainbow-hued sculpted gopuram.",
    significance:
      "Celebrated in 7th-century Tamil Shaivite literature, featuring a magnificent temple tank (Theppakulam) and hosting the colorful Arupathumoovar festival.",
    verifiedDetails: true,
  },
  T0064: {
    image: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Shri_Jagannath_Temple%2CPuri.jpg",
    description:
      "Shree Jagannath Temple in Puri is a majestic 12th-century Kalinga-style temple dedicated to Lord Jagannath, brother Balabhadra, and sister Subhadra.",
    significance:
      "One of the sacred Char Dham pilgrimage centers. World-renowned for its annual Ratha Yatra (Chariot Festival), Mahaprasad cooked in the world's largest traditional kitchen, and the Patitapavana flag.",
    verifiedDetails: true,
  },
  T0065: {
    image: "https://upload.wikimedia.org/wikipedia/commons/4/49/KONARK_SUN_Temple.jpg",
    description:
      "Konark Sun Temple is a 13th-century monumental chariot temple carved out of sandstone along the Bay of Bengal coast in Odisha.",
    significance:
      "A UNESCO World Heritage monument shaped like a colossal 24-wheeled chariot pulled by seven galloping stone horses, designed to catch the first rays of the rising dawn sun.",
    verifiedDetails: true,
  },
  T0075: {
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Lingaraj_temple_Bhubaneswar.jpg",
    description:
      "Lingaraj Temple in Bhubaneswar is the crowning glory of Kalinga architectural heritage, dedicated to Lord Harihara (unification of Shiva and Vishnu).",
    significance:
      "Towering 55 meters above the temple city with its Bindusagar holy lake, containing over 50 secondary shrines dating from the 11th century Somavamsi dynasty.",
    verifiedDetails: true,
  },
  T0076: {
    image: "https://upload.wikimedia.org/wikipedia/commons/a/af/Mukteswar_Temple.jpg",
    description:
      "Mukteswar Temple in Bhubaneswar is hailed as the 'Gem of Odisha Architecture', famous for its gracefully arched Torana gateway and delicate stone carvings.",
    significance:
      "10th-century architectural masterpiece marking the peak of early Kalinga stone masonry, depicting spiritual yogic postures and coastal lore.",
    verifiedDetails: true,
  },
  T0077: {
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Dakshineswar_Kali_Temple_view_from_Ganga.jpg",
    description:
      "Kapil Muni Temple is situated at the southern tip of Sagar Island in the Sundarbans delta, where the sacred Ganges river empties into the Bay of Bengal.",
    significance:
      "The site of the colossal annual Gangasagar Mela on Makar Sankranti, the second largest human gathering after the Kumbh Mela, where pilgrims take the sacred ocean dip.",
    verifiedDetails: true,
  },
  T0079: {
    image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Pondicherry_Manakula_Vinayagar_Temple.JPG",
    description:
      "Arulmigu Manakula Vinayagar Temple in White Town, Puducherry, dates back prior to the French colonization in 1666, fronting the scenic Bay of Bengal promenade.",
    significance:
      "Celebrated for its golden vimana, 40 distinct depictions of Ganesha, and historic resistance against colonizer demolition attempts, revered across French and Tamil traditions.",
    verifiedDetails: true,
  },
  T0084: {
    image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Gangeshwar_Temple%2CDiu.jpg",
    description:
      "Gangeshwar Mahadev Temple is a serene seaside cave sanctuary situated on the sea-rocks of Fudam in Diu, facing the Arabian Sea.",
    significance:
      "Features five self-manifested Shiva lingams of varying sizes, continuously washed and cleansed by tidal ocean waves crashing against the rocky coast.",
    verifiedDetails: true,
  },
  T0177: {
    image: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Dakshineswar_Kali_Temple_view_from_Ganga.jpg",
    description:
      "Dakshineswar Kali Temple is a world-renowned 19th-century Navaratna (nine-spired) temple complex on the banks of the Hooghly estuary in Kolkata.",
    significance:
      "Consecrated by Rani Rashmoni in 1855 and sacred to mystic Sri Ramakrishna Paramahamsa, featuring 12 waterfront Shiva shrines and a Radha-Krishna temple.",
    verifiedDetails: true,
  },
  T0178: {
    image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Kalighat_Temple%2C_Kalighat.jpg",
    description:
      "Kalighat Kali Temple is one of the 51 sacred Shakti Peethas in India, situated along the old canal course of the Adi Ganga river.",
    significance:
      "Revered where the toes of Goddess Sati's right foot fell, constructed in the classical Bengal Chala roof style with vibrant terracotta motifs.",
    verifiedDetails: true,
  },
};

// Regional architectural image pools tailored to specific coastal states & temple styles
export const REGIONAL_TEMPLE_IMAGES: Record<string, string[]> = {
  Gujarat: [
    "https://upload.wikimedia.org/wikipedia/commons/8/8c/Somnath_temple_Gujarat_India.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/a/a2/Dwarkadheesh_temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/0/03/Rukmini_Devi_Temple.JPG",
    "https://upload.wikimedia.org/wikipedia/commons/a/ac/Nageshwar_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/0/0f/Bhadkeshwar_Mahadev_Temple_during_Dwaraka_DWARASPDB_2015_%282%29.jpg",
  ],
  Maharashtra: [
    "https://upload.wikimedia.org/wikipedia/commons/2/2d/Ganpatipule_temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/3/3d/Kunakeshwar_temple_1.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/d/dd/The_Famous_SiddhiVinayak_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/9/92/Kunkeshwar_seashore_kokan.jpg",
  ],
  Goa: [
    "https://upload.wikimedia.org/wikipedia/commons/c/cb/Goa_-_Shri_Mangueshi_temple_%2813%29.JPG",
    "https://upload.wikimedia.org/wikipedia/commons/9/93/Shree_Shantadurga_Temple%2C_Donshiwado%2C_Ponda%2C_Goa_vrvbgoa2k24_%2890%29.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/a/a7/TAMBDI_SURLA_MAHADEV_TEMPLE.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/e/e7/Goa_-_Shri_Mangueshi_temple_%285%29.JPG",
  ],
  Karnataka: [
    "https://upload.wikimedia.org/wikipedia/commons/4/49/Murudeshwar_Shiva_Statue.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/e/e4/Gokarna_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/d/da/Udupi_Krishna_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/e/eb/Mookambika_Temple%2C_Kollur.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/2/2e/Gokarnanatheshwara_Temple_in_Kudroli.jpg",
  ],
  Kerala: [
    "https://upload.wikimedia.org/wikipedia/commons/7/75/Sri_Padmanabhaswamy_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/d/d1/Attukal_temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/e/eb/Guruvayur_Sree_Krishna_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/7/71/Ambalappuzha_Sree_Krishna_Temple_01.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/e/ef/Janardanaswamy_Temple_Pond.jpg",
  ],
  "Tamil Nadu": [
    "https://upload.wikimedia.org/wikipedia/commons/3/32/Shore_Temple_Mahabalipuram.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/e/e9/Tiruchendur_murugan_temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/2/25/Ramanathaswamy_temple_corridor.JPG",
    "https://upload.wikimedia.org/wikipedia/commons/5/59/The_Kanyakumari_temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/2/21/Chidambaram_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/b/ba/Kapaleeswarar_temple.jpg",
  ],
  Odisha: [
    "https://upload.wikimedia.org/wikipedia/commons/7/7b/Shri_Jagannath_Temple%2CPuri.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/49/KONARK_SUN_Temple.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/4d/Lingaraj_temple_Bhubaneswar.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/a/af/Mukteswar_Temple.jpg",
  ],
  "West Bengal": [
    "https://upload.wikimedia.org/wikipedia/commons/6/6c/Dakshineswar_Kali_Temple_view_from_Ganga.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/5/5c/Kalighat_Temple%2C_Kalighat.jpg",
  ],
  Puducherry: [
    "https://upload.wikimedia.org/wikipedia/commons/f/fa/Pondicherry_Manakula_Vinayagar_Temple.JPG",
    "https://upload.wikimedia.org/wikipedia/commons/3/32/Shore_Temple_Mahabalipuram.jpg",
  ],
  "Dadra and Nagar Haveli and Daman and Diu": [
    "https://upload.wikimedia.org/wikipedia/commons/6/62/Gangeshwar_Temple%2CDiu.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/5/58/Gangeshwar_Temple.jpg",
  ],
};

// Global fallback for any region without a specific pool
const GENERAL_FALLBACK_IMAGES = [
  "https://upload.wikimedia.org/wikipedia/commons/8/8c/Somnath_temple_Gujarat_India.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/4/49/Murudeshwar_Shiva_Statue.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/3/32/Shore_Temple_Mahabalipuram.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/7/7b/Shri_Jagannath_Temple%2CPuri.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/7/75/Sri_Padmanabhaswamy_Temple.jpg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2d/Ganpatipule_temple.jpg",
];

export function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

export function parseTempleCSV(csvText: string): Temple[] {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length <= 1) return [];

  // Parse header
  const header = parseCSVLine(lines[0]).map((h) => h.toLowerCase());
  const idIdx = header.indexOf("temple_id");
  const nameIdx = header.indexOf("temple_name");
  const stateIdx = header.indexOf("state_ut");
  const cityIdx = header.indexOf("city_or_area");
  const deityIdx = header.indexOf("primary_deity");
  const catIdx = header.indexOf("coastal_category");
  const latIdx = header.indexOf("latitude_approx");
  const lngIdx = header.indexOf("longitude_approx");
  const urlIdx = header.indexOf("official_reference_url");
  const hoursIdx = header.indexOf("opening_hours");
  const feeIdx = header.indexOf("entry_fee_inr");
  const festIdx = header.indexOf("festival_dates");
  const rulesIdx = header.indexOf("dress_code_and_rules");
  const accessIdx = header.indexOf("accessibility_notes");
  const dateIdx = header.indexOf("last_verified_date");
  const statusIdx = header.indexOf("verification_status");

  const templesMap = new Map<string, Temple>();

  for (let i = 1; i < lines.length; i++) {
    const cols = parseCSVLine(lines[i]);
    const templeId = cols[idIdx] || `T${String(i).padStart(4, "0")}`;
    const templeName = cols[nameIdx];
    if (!templeName) continue;

    const latRaw = cols[latIdx];
    const lngRaw = cols[lngIdx];
    const lat = latRaw && !isNaN(Number(latRaw)) ? parseFloat(latRaw) : null;
    const lng = lngRaw && !isNaN(Number(lngRaw)) ? parseFloat(lngRaw) : null;
    const state = cols[stateIdx] || "India";

    const enrichment = CURATED_TEMPLE_ENRICHMENTS[templeId];

    // Pick authentic regional image based on state architecture
    const statePool = REGIONAL_TEMPLE_IMAGES[state] || GENERAL_FALLBACK_IMAGES;
    const hash = Math.abs(templeId.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0));
    const fallbackImage = statePool[hash % statePool.length];

    const temple: Temple = {
      templeId,
      templeName,
      stateUt: state,
      cityOrArea: cols[cityIdx] || "Coastal Belt",
      primaryDeity: cols[deityIdx] || "Sacred Shrine",
      coastalCategory: cols[catIdx] || "Coastal_Region",
      latitudeApprox: lat,
      longitudeApprox: lng,
      officialReferenceUrl: cols[urlIdx] || "",
      openingHours: cols[hoursIdx] || "Verify with official temple administration",
      entryFeeInr: cols[feeIdx] || "Verify locally; may vary",
      festivalDates: cols[festIdx] || "Varies by year; verify official calendar",
      dressCodeAndRules: cols[rulesIdx] || "Verify official temple rules",
      accessibilityNotes: cols[accessIdx] || "Verify locally",
      lastVerifiedDate: cols[dateIdx] || "Not yet verified",
      verificationStatus:
        cols[statusIdx] || "Starter reference; verify coordinates and details before production",
      image: enrichment?.image || fallbackImage,
      description:
        enrichment?.description ||
        `Revered ${cols[deityIdx] || "coastal"} temple situated in ${cols[cityIdx] || ""}, ${state}. An integral part of the regional maritime cultural legacy.`,
      significance:
        enrichment?.significance ||
        `Prominent sacred site in ${state} preserving centuries of devotional traditions and festive coastal heritage.`,
      verifiedDetails: enrichment?.verifiedDetails || false,
    };

    // Avoid duplicates by unique temple_id
    if (!templesMap.has(templeId)) {
      templesMap.set(templeId, temple);
    }
  }

  return Array.from(templesMap.values());
}

export const DEFAULT_TEMPLES: Temple[] = parseTempleCSV(RAW_TEMPLES_CSV);
