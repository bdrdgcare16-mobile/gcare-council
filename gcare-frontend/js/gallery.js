const galleryData = [
  // Kanchipuram
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (1).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (2).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (3).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (4).jpeg"},
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (5).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (6).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (7).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (8).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (9).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (10).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (11).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (12).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (13).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (14).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (15).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (16).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (17).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (18).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (19).jpeg" },
  { branch: "kanchipuram", image: "assets/images/kanchipuram/kanchipuram (20).jpeg"},
  // Ennore
  { branch: "ennore", image: "assets/images/Ennore/ennore (1).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (2).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (3).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (4).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (5).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (6).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (7).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (8).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (9).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (10).jpeg"},
  { branch: "ennore", image: "assets/images/Ennore/ennore (11).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (12).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (13).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (14).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (15).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (16).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (17).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (18).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (19).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (20).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (21).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (22).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (23).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (24).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (25).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (26).jpeg" },
  { branch: "ennore", image: "assets/images/Ennore/ennore (27).jpeg" },
  // Salai
  { branch: "salai", image: "assets/images/salai/salai(1).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(2).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(3).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(4).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(5).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(6).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(7).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(8).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(9).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(10).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(11).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(12).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(13).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(14).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(15).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(16).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(17).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(18).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(19).jpeg" },
  { branch: "salai", image: "assets/images/salai/salai(20).jpeg" },
  

  // Nagapattinam
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (1).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (2).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (3).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (4).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (5).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (6).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (7).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (8).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (9).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (10).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (11).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (12).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (13).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (14).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (15).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (16).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (17).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (18).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (19).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (20).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (21).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (22).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (23).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (24).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (25).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (26).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (27).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (28).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (29).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (30).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (31).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (32).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (33).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (34).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (35).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (36).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (37).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (38).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (39).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (40).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (41).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (42).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (43).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (44).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (45).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (46).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (47).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (48).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (49).jpg" },
  { branch: "nagapattinam", image: "assets/images/Nagapattinam/nagapattinam 1 (50).jpg" },

  // Nemilicherry
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (1).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (2).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (3).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (4).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (5).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (6).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (7).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (8).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (9).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (10).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (11).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (12).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (13).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (14).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (15).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (16).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (17).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (18).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (19).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (20).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (21).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (22).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (23).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (24).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (25).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (26).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (27).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (28).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (29).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (30).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (31).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (32).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (33).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (34).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (35).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (36).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (37).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (38).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (39).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (40).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (41).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (42).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (43).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (44).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (45).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (46).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (47).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (48).jpg" },
  { branch: "nemilicherry", image: "assets/images/Nemilicherry/Nemilicherry (49).jpg" },

  // Thiruthani
  { branch: "thiruthani", image: "assets/images/thiruthani/thiruthani (1).jpeg" },
  { branch: "thiruthani", image: "assets/images/thiruthani/thiruthani (2).jpeg" },
  { branch: "thiruthani", image: "assets/images/thiruthani/thiruthani (3).jpeg" },
  { branch: "thiruthani", image: "assets/images/thiruthani/thiruthani (4).jpeg" },
  { branch: "thiruthani", image: "assets/images/thiruthani/thiruthani (5).jpeg" },
  { branch: "thiruthani", image: "assets/images/thiruthani/thiruthani (6).jpeg" },
  { branch: "thiruthani", image: "assets/images/thiruthani/thiruthani (7).jpeg" },
  
  { branch: "pudur", image: "assets/images/pudur/pudur(1).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(2).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(3).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(4).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(5).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(6).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(7).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(8).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(9).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(10).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(11).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(12).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(13).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(14).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(15).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(16).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(17).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(18).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(19).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(20).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(21).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(22).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(23).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(24).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(25).jpeg" },
  { branch: "pudur", image: "assets/images/pudur/pudur(26).jpeg" },
  
  

  // Thiruvallur
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (1).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (2).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (3).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (4).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (5).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (6).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (7).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (8).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (9).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (10).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (11).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (12).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (13).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (14).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (15).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (16).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (17).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (18).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (19).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (20).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (21).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (22).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (23).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (24).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (25).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (26).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (27).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (28).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (29).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (30).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (31).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (32).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (33).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (34).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (35).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (36).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (37).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (38).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (39).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (40).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (41).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (42).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (43).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (44).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (45).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (46).jpeg" },
  { branch: "thiruvallur", image: "assets/images/thiruvallur/Thiruvallur (47).jpeg" },
  
  // Poonamallee
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (1).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (2).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (3).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (4).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (5).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (6).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (7).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (8).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (9).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (10).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (11).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (12).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (13).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (14).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (15).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (16).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (17).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (18).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (20).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (21).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (22).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (23).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (24).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (25).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (26).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (27).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (28).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (29).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (30).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (31).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (32).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (33).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (34).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (35).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (36).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (37).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (38).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (39).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (40).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (41).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (42).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (43).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (44).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (45).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (46).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (47).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (48).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (49).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (50).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (51).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (52).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (53).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (54).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (55).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (56).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (57).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (58).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (59).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (60).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (61).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (62).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (63).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (64).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (65).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (66).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (67).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (68).jpeg" },
  { branch: "poonamallee", image: "assets/images/poonamallee/Poonamallee1  (69).jpeg" },
];

// Gallery images for "All" branch
const defaultGalleryImages = [
  { branch: "all", image: "assets/images/gallery/gallery1.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery2.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery3.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery4.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery5.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery6.jpg" },
  { branch: "all", image: "assets/images/gallery/gallery7.jpg" },
  { branch: "all", image: "assets/images/gallery/gallery8.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery9.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery10.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery11.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery12.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery13.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery14.jpeg" },
  { branch: "all", image: "assets/images/gallery/gallery15.jpeg" }
];

document.addEventListener("DOMContentLoaded", function () {

  const buttons =
    document.querySelectorAll(".gallery-btn");

  buttons.forEach((button) => {

    button.addEventListener(
      "click",
      function () {

        buttons.forEach((btn) => {
          btn.classList.remove("active");
        });

        this.classList.add("active");

        const branch =
          this
            .getAttribute("data-branch")
            .toLowerCase();

        showGalleryImages(branch);
      }
    );

  });

  showGalleryImages("all");

});


function showGalleryImages(branch) {

  const galleryGrid =
    document.getElementById("galleryGrid");

  galleryGrid.style.opacity = "0";

  galleryGrid.style.transform =
    "translateY(18px)";


  setTimeout(() => {

    let filteredImages = [];


    if (branch === "all") {

      filteredImages =
        defaultGalleryImages;

    } else {

      filteredImages =
        galleryData.filter(
          (item) =>
            item.branch === branch
        );

    }


    galleryGrid.innerHTML = "";


    if (!filteredImages.length) {

      galleryGrid.innerHTML = `
        <div class="no-images">
          <h3>No images available</h3>

          <p>
            No gallery photos are available
            for this branch right now.
          </p>
        </div>
      `;

    } else {

      filteredImages.forEach(
        (item, index) => {

          const galleryItem =
            createGalleryItem(
              item,
              index
            );

          galleryGrid.appendChild(
            galleryItem
          );

        }
      );

    }
    setTimeout(() => {

      galleryGrid.style.opacity = "1";

      galleryGrid.style.transform =
        "translateY(0)";

    }, 60);
  }, 220);

}
function createGalleryItem(item, index) {

  const div =
    document.createElement("div");

  div.className =
    "gallery-item";

  div.style.animationDelay =
    `${index * 0.06}s`;

  const img = document.createElement("img");
  img.src = item.image;
  img.alt =
    item.branch && item.branch !== "all"
      ? item.branch.charAt(0).toUpperCase() +
        item.branch.slice(1) +
        " gallery image"
      : "G Care Council gallery image";

  img.onerror = function() {
    console.error(`Gallery image not found: ${item.image}`);
    this.src = "";
    this.style.display = "none";
  };
  div.appendChild(img);
  return div;
}