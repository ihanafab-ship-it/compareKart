/* ==========================================================
   CompareKart — product options, prices per site and the
   "when do you need it?" question. Used by index.html and
   smart-shop.html, after products.js and catalog.js.
   Prices and stock are samples for the demo, not live data.
   ========================================================== */

/* Options shown for general searches: [name, typical price ₹, photo (Wikimedia Commons)] */
const OPTIONS = {
  "ring": [
    ["Silver-tone band with stones",649,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Starlight_-_white_gold_ring_with_diamonds.jpg/330px-Starlight_-_white_gold_ring_with_diamonds.jpg"],
    ["Rose gold-tone band, black stone",899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Domed_gold_ring_with_a_black_diamond.jpg/330px-Domed_gold_ring_with_a_black_diamond.jpg"],
    ["Gold-tone band with small stones",799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Gold_ring_with_diamonds_and_garnets_1.jpg/330px-Gold_ring_with_diamonds_and_garnets_1.jpg"],
    ["Big solitaire stone ring",499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Diamond_Ring_2013.jpg/330px-Diamond_Ring_2013.jpg"],
    ["Gold-tone ring, dark blue stone",1199,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Dark_Sapphire_and_diamond_ring.jpg/330px-Dark_Sapphire_and_diamond_ring.jpg"],
    ["Stacked ring set, blue stone",1499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Grace-teal-sapphire-diamond-engagement-ring-Milla-diamond-wedding-ring-stack-Sydney-jeweller-Lizunova-Fine-Jewels-NSW-Australia.jpg/330px-Grace-teal-sapphire-diamond-engagement-ring-Milla-diamond-wedding-ring-stack-Sydney-jeweller-Lizunova-Fine-Jewels-NSW-Australia.jpg"],
    ["Twisted oxidised ring",299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/02024_0353_Silver_finger_ring%2C_Lesser_Poland%2C_1000_AD.jpg/330px-02024_0353_Silver_finger_ring%2C_Lesser_Poland%2C_1000_AD.jpg"],
  ],
  "necklace": [
    ["Thin gold-tone bead necklace",749,"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Gold_necklace_MET_DP336810.jpg/330px-Gold_necklace_MET_DP336810.jpg"],
    ["Heavy bridal-style necklace",2499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/A_gold_necklace_from_Sirkap%2C_Taxila%2C_and_dates_back_to_the_1st_Century_CE%2C_National_Museum%2C_Delhi.jpg/330px-A_gold_necklace_from_Sirkap%2C_Taxila%2C_and_dates_back_to_the_1st_Century_CE%2C_National_Museum%2C_Delhi.jpg"],
    ["Gold-tone chain with pendant",899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Minoan_gold_necklace_archmus_Heraklion.jpg/330px-Minoan_gold_necklace_archmus_Heraklion.jpg"],
    ["Layered pearl-style necklace",999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Long_pearl_necklace_with_cultured_baroque_saltwater_pearls_1.jpg/330px-Long_pearl_necklace_with_cultured_baroque_saltwater_pearls_1.jpg"],
    ["Delicate stone necklace",1299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Seed_pearl_and_Emerald_Necklace_of_Rani_Jindan_from_the_Toor_Collection.jpg/330px-Seed_pearl_and_Emerald_Necklace_of_Rani_Jindan_from_the_Toor_Collection.jpg"],
    ["Silver-tone pendant on chain",549,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Silver_necklace_with_a_Chai_Hamsa_pendant%2C_March_2024_11.jpg/330px-Silver_necklace_with_a_Chai_Hamsa_pendant%2C_March_2024_11.jpg"],
    ["Chunky bead necklace",349,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Beaded_Necklace_MET_dp30582.jpg/330px-Beaded_Necklace_MET_dp30582.jpg"],
  ],
  "earrings": [
    ["Jhumka with pink stones",499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Gold_Jhumka%2C_dogra_culture%2C_Jammu.jpg/330px-Gold_Jhumka%2C_dogra_culture%2C_Jammu.jpg"],
    ["Gold-tone jhumka",649,"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Gold_Jhumka_from_Kangra%2C_Himachal_Pradesh.jpg/330px-Gold_Jhumka_from_Kangra%2C_Himachal_Pradesh.jpg"],
    ["Jhumka with red beads",399,"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Golden_Dogri_Jhumka%2C_Dogra_culture%2C_Jammu.jpg/330px-Golden_Dogri_Jhumka%2C_Dogra_culture%2C_Jammu.jpg"],
    ["Silver-tone statement hoops",549,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Pair_of_gold_hoop_earrings_with_Erotes_riding_doves_MET_262372.jpg/330px-Pair_of_gold_hoop_earrings_with_Erotes_riding_doves_MET_262372.jpg"],
    ["Small stud earrings",249,"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Stud_earring..JPG/330px-Stud_earring..JPG"],
  ],
  "bracelet": [
    ["Silver-tone cuff pair",599,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Silver_bracelet_MET_DP114296.jpg/330px-Silver_bracelet_MET_DP114296.jpg"],
    ["Gold-tone bangle set",899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Gold_bangles_with_intricate_patterns_in_a_jewelry_display_Bangladesh_02.jpg/330px-Gold_bangles_with_intricate_patterns_in_a_jewelry_display_Bangladesh_02.jpg"],
    ["Silver-tone charm bracelet",749,"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/%D0%92%D0%B8%D0%BD%D1%82%D0%B0%D0%B6%D0%BD%D1%8B%D0%B9_%D1%87%D0%B0%D1%80%D0%BC-%D0%B1%D1%80%D0%B0%D1%81%D0%BB%D0%B5%D1%82.png/330px-%D0%92%D0%B8%D0%BD%D1%82%D0%B0%D0%B6%D0%BD%D1%8B%D0%B9_%D1%87%D0%B0%D1%80%D0%BC-%D0%B1%D1%80%D0%B0%D1%81%D0%BB%D0%B5%D1%82.png"],
    ["Chunky charm bracelet",649,"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Charm_Bracelet_made_by_SF_Bay_Area_Silver_Clay_Group.jpg/330px-Charm_Bracelet_made_by_SF_Bay_Area_Silver_Clay_Group.jpg"],
    ["Green bead bracelet",299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Beaded_Bracelet_from_Baki%27s_Burial_MET_LC-35_3_63_EGDP025367.jpg/330px-Beaded_Bracelet_from_Baki%27s_Burial_MET_LC-35_3_63_EGDP025367.jpg"],
    ["Wide patterned gold-tone bangle",1099,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Bracelet_11-o.lau-F180.LA1029.jpg/330px-Bracelet_11-o.lau-F180.LA1029.jpg"],
  ],
  "shirt": [
    ["White formal shirt",899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Camisade_pu%C3%B1o_doble.jpg/330px-Camisade_pu%C3%B1o_doble.jpg"],
    ["Green formal shirt",799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Arrow_Dress_Shirt_producing_in_a_RMG_factory_of_Bangladesh.jpg/330px-Arrow_Dress_Shirt_producing_in_a_RMG_factory_of_Bangladesh.jpg"],
    ["Purple formal shirt",749,"https://upload.wikimedia.org/wikipedia/commons/d/dc/Dress_Shirt_quality_checking_in_a_RMG_factory_of_Bangladesh.JPG"],
    ["Pink formal shirt",999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Arnaud_Rousseau_Dress_Shirt_with_a_Modern_Spread_Collar.jpg/330px-Arnaud_Rousseau_Dress_Shirt_with_a_Modern_Spread_Collar.jpg"],
  ],
  "dress": [
    ["Striped flared sun dress",1299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Sun_dress.tif/lossy-page1-330px-Sun_dress.tif.jpg"],
    ["Black cocktail dress",1999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Spring-Summer_1951_Jacques_Griffe_cocktail_dress_with_trumpet_hem.jpg/330px-Spring-Summer_1951_Jacques_Griffe_cocktail_dress_with_trumpet_hem.jpg"],
    ["Cream and black evening dress",2799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/1912_evening_dress.jpg/330px-1912_evening_dress.jpg"],
    ["Checked full-skirt dress",1799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Evening_Dress_1850-1955_%28American%29.jpg/330px-Evening_Dress_1850-1955_%28American%29.jpg"],
  ],
  "kurta": [
    ["Blue cotton kurta",799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Blue_khadi_kurta.jpg/330px-Blue_khadi_kurta.jpg"],
    ["Off-white classic kurta",699,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Kurta_traditional_front_sandalwood_buttons.jpg/330px-Kurta_traditional_front_sandalwood_buttons.jpg"],
    ["Green printed kurti",599,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Ladies_kurta_green.jpg/330px-Ladies_kurta_green.jpg"],
    ["White and red kurti",649,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Ladies_kurta_white.jpg/330px-Ladies_kurta_white.jpg"],
    ["White printed kurti",549,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Ladies_kurta_with_leggings.jpg/330px-Ladies_kurta_with_leggings.jpg"],
    ["Teal embroidered kurta",1199,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Kurta_Indian_Dress_for_Woman.jpg/330px-Kurta_Indian_Dress_for_Woman.jpg"],
  ],
  "saree": [
    ["White and pink printed saree",799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Saree_image.jpg/330px-Saree_image.jpg"],
    ["Blue Sambalpuri-style saree",1899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Sambhalpuri_Saree_%28Blue%29.jpg/330px-Sambhalpuri_Saree_%28Blue%29.jpg"],
    ["Blue silk-style saree",2999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/A_silk_saree_loom_in_Kumbakonam%2C_Tamil_Nadu.jpg/330px-A_silk_saree_loom_in_Kumbakonam%2C_Tamil_Nadu.jpg"],
    ["Pink saree, silver-tone border",1599,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Saree_with_silver_border.jpg/330px-Saree_with_silver_border.jpg"],
    ["Maroon saree, gold-tone border",2199,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Sari_Border_in_red_and_gold.jpg/330px-Sari_Border_in_red_and_gold.jpg"],
  ],
  "watch": [
    ["Blue dial steel watch",2499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Montinari_Milano.jpg/330px-Montinari_Milano.jpg"],
    ["Gold-tone chronograph watch",2999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Fossil_wristwatch_with_white_background.jpg/330px-Fossil_wristwatch_with_white_background.jpg"],
    ["Black dial everyday watch",1299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Junghans_Funkuhr_um_2005_%282022-01-30_Sp%29.JPG/330px-Junghans_Funkuhr_um_2005_%282022-01-30_Sp%29.JPG"],
    ["Minimal white dial watch",999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Wristwatch_Prologue.jpg/330px-Wristwatch_Prologue.jpg"],
    ["Black strap chronograph",1799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Fashion-wristwatch-time-watch_%2824217032812%29.jpg/330px-Fashion-wristwatch-time-watch_%2824217032812%29.jpg"],
    ["Rugged black sports watch",1499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/G-shock_G100.jpg/330px-G-shock_G100.jpg"],
  ],
  "bag": [
    ["Tan satchel handbag",1799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Leather_handbag_by_Les_cuirs_d%27Agathe_%28DSC07738%29.jpg/330px-Leather_handbag_by_Les_cuirs_d%27Agathe_%28DSC07738%29.jpg"],
    ["Green structured handbag",1499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Kelly_Bag.jpg/330px-Kelly_Bag.jpg"],
    ["Black tote bag",399,"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Wikipedia_tote_bag.JPG/330px-Wikipedia_tote_bag.JPG"],
    ["Yellow tote bag",449,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Totebag.jpg/330px-Totebag.jpg"],
    ["Blue shoulder bag",1199,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Tumi_mens_shoulder_bag_valentine.jpg/330px-Tumi_mens_shoulder_bag_valentine.jpg"],
    ["Dark crossbody bag",999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/SAKURAKO_gets_a_new_shoulder_bag._%286992508655%29.jpg/330px-SAKURAKO_gets_a_new_shoulder_bag._%286992508655%29.jpg"],
  ],
  "sunglasses": [
    ["Yellow frame sunglasses",399,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Oerol_2017_sunglasses%2C_Oude_Pekela_%282020%29_02.jpg/330px-Oerol_2017_sunglasses%2C_Oude_Pekela_%282020%29_02.jpg"],
    ["Dark aviator sunglasses",899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Aviator_sunglasses_2.jpg/330px-Aviator_sunglasses_2.jpg"],
    ["Classic aviator sunglasses",1199,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/RayBanAviator.jpg/330px-RayBanAviator.jpg"],
    ["Rimless tinted sunglasses",699,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Randolph_Engineering_5-11_007.jpg/330px-Randolph_Engineering_5-11_007.jpg"],
  ],
  "perfume": [
    ["Amber perfume in classic bottle",1299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Bottle_of_L%27Aimant_perfume_-_Coty_-1927-1.jpg/330px-Bottle_of_L%27Aimant_perfume_-_Coty_-1927-1.jpg"],
    ["Blue bottle perfume",899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Perfume_set_from_Sovjetunio_cca_1965.jpg/330px-Perfume_set_from_Sovjetunio_cca_1965.jpg"],
    ["Dark bottle perfume",1599,"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/A_Suma-perfume_by_Coty.1.jpg/330px-A_Suma-perfume_by_Coty.1.jpg"],
    ["Clear bottle fresh perfume",699,"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Perfume_glass_bottle.jpg/330px-Perfume_glass_bottle.jpg"],
  ],
  "headphones": [
    ["Black over-ear headphones",1499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/MDR-ZX310.jpg/330px-MDR-ZX310.jpg"],
    ["Blue wireless headphones",1799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Sony_WH-CH510_Bluetooth_Over-Ear_Headphone.jpg/330px-Sony_WH-CH510_Bluetooth_Over-Ear_Headphone.jpg"],
    ["Navy wireless headphones",2299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/JBL_LIVE_650_BTNC_%28Over-Ear_Noise_Cancelling_Headphone%29._%2851127342181%29.jpg/330px-JBL_LIVE_650_BTNC_%28Over-Ear_Noise_Cancelling_Headphone%29._%2851127342181%29.jpg"],
    ["White over-ear headphones",2999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Headphones_1.jpg/330px-Headphones_1.jpg"],
    ["Black studio headphones",3499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Technics_%D0%A2%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D1%81.JPG/330px-Technics_%D0%A2%D0%B5%D1%85%D0%BD%D0%B8%D0%BA%D1%81.JPG"],
  ],
  "shoes": [
    ["Grey running shoes",1999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/2023_Adidas_Yeezy_350_V2_EF2905_%281%29.jpg/330px-2023_Adidas_Yeezy_350_V2_EF2905_%281%29.jpg"],
    ["Blue running shoes",2299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Avia_Shoes.jpg/330px-Avia_Shoes.jpg"],
    ["White sneakers, blue stripes",2499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/North_Star_sneakers_%282%29.jpg/330px-North_Star_sneakers_%282%29.jpg"],
    ["Red running shoes",1799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Pink_Running_Shoes_%288086978002%29.jpg/330px-Pink_Running_Shoes_%288086978002%29.jpg"],
    ["Black and pink trainers",1599,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Campus_Women%27s_Perry_%28L%29_Running_Shoes.jpg/330px-Campus_Women%27s_Perry_%28L%29_Running_Shoes.jpg"],
    ["Red canvas shoes",899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Tennis_shoes.jpg/330px-Tennis_shoes.jpg"],
  ],
  "heels": [
    ["Black strappy heels",1599,"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Black_stiletto_high_heel_shoes.jpg/330px-Black_stiletto_high_heel_shoes.jpg"],
    ["Navy block heels",1299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Black_high-heeled_shoes_for_flight_attendants_at_CAMC_%2820240518150910%29.jpg/330px-Black_high-heeled_shoes_for_flight_attendants_at_CAMC_%2820240518150910%29.jpg"],
    ["Maroon pumps",1399,"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/High-heeled_shoes_on_display_in_Huangpu%2C_Shanghai_%2820180211145140%29.jpg/330px-High-heeled_shoes_on_display_in_Huangpu%2C_Shanghai_%2820180211145140%29.jpg"],
    ["Red pumps",1499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Red_round_toe_high-heel_shoes_%2820190529142616%29.jpg/330px-Red_round_toe_high-heel_shoes_%2820190529142616%29.jpg"],
  ],
  "slippers": [
    ["Green flip-flops",249,"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Green_flip_flops_on_red_background.jpg/330px-Green_flip_flops_on_red_background.jpg"],
    ["Black patterned flip-flops",299,"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Zombies_flip_flops.jpg/330px-Zombies_flip_flops.jpg"],
    ["Blue printed flip-flops",349,"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Small_flip-flops.jpg/330px-Small_flip-flops.jpg"],
  ],
  "wallet": [
    ["Black leather wallet",799,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg/330px-Leather_bi-fold_wallet_by_Eugene_Pik_%282021%29_04.jpg"],
    ["Dark textured wallet",999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Aarong_leather_wallet.jpg/330px-Aarong_leather_wallet.jpg"],
    ["Red leather wallet",699,"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Brown_Leather_Wallet_with_Embroidered_Decoration_-_DPLA_-_d7979a2b0d6da8fa8783bd0edf3c7a20_%28page_31%29.jpg/330px-Brown_Leather_Wallet_with_Embroidered_Decoration_-_DPLA_-_d7979a2b0d6da8fa8783bd0edf3c7a20_%28page_31%29.jpg"],
    ["Tan folded wallet",899,"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Leather_Wallet_with_a_Strap_Closure_-_DPLA_-_01e1cfae03bc0ce9106a5a7d5e4a9981_%28page_1%29.jpg/330px-Leather_Wallet_with_a_Strap_Closure_-_DPLA_-_01e1cfae03bc0ce9106a5a7d5e4a9981_%28page_1%29.jpg"],
  ],
  "lipstick": [
    ["Red lipstick, gold-tone case",399,"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/MAC_pink_lipstick_%281%29.jpg/330px-MAC_pink_lipstick_%281%29.jpg"],
    ["Nude brown lipstick",349,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Lipstick_%28product%29.jpg/330px-Lipstick_%28product%29.jpg"],
    ["Peach lipstick, black case",499,"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Lipstick_and_lipgloss.jpg/330px-Lipstick_and_lipgloss.jpg"],
  ],
  "phone": [
    ["Apple iPhone 15",54999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/IPhone_15_Vector.svg/330px-IPhone_15_Vector.svg.png"],
    ["Apple iPhone 16",69999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/IPhone_16_Vector.svg/330px-IPhone_16_Vector.svg.png"],
    ["Samsung Galaxy S24",52999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Samsung_Galaxy_S24%2C_Sperrbildschirm.JPG/330px-Samsung_Galaxy_S24%2C_Sperrbildschirm.JPG"],
    ["Samsung Galaxy S25",74999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/%E7%AC%AC%E4%B8%80%E6%89%8B%EF%BC%81Samsung_Galaxy_S25%E7%B3%BB%E5%88%97%E6%8B%BF%E5%88%B0%E4%BA%86%EF%BC%9A5%E4%B8%AA%E5%8D%87%E7%BA%A7%EF%BC%81S_Pen%E4%B8%8D%E6%94%AF%E6%8C%81%E8%93%9D%E7%89%99%E4%BA%86%EF%BC%9F_%282160p_50fps_VP9-96kbit_AAC%29-00.00.07.100.png/330px-%E7%AC%AC%E4%B8%80%E6%89%8B%EF%BC%81Samsung_Galaxy_S25%E7%B3%BB%E5%88%97%E6%8B%BF%E5%88%B0%E4%BA%86%EF%BC%9A5%E4%B8%AA%E5%8D%87%E7%BA%A7%EF%BC%81S_Pen%E4%B8%8D%E6%94%AF%E6%8C%81%E8%93%9D%E7%89%99%E4%BA%86%EF%BC%9F_%282160p_50fps_VP9-96kbit_AAC%29-00.00.07.100.png"],
    ["Samsung Galaxy A55 5G",27999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Samsung_Galaxy_A55_5G_2024.jpg/330px-Samsung_Galaxy_A55_5G_2024.jpg"],
    ["OnePlus 13",66999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/OnePlus_13_back.jpg/330px-OnePlus_13_back.jpg"],
    ["Nothing Phone 1",24999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Nothing_phone%281%29_White_%28back%29.svg/330px-Nothing_phone%281%29_White_%28back%29.svg.png"],
    ["Xiaomi 14",47999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/23116PN5BC.jpg/330px-23116PN5BC.jpg"],
    ["Redmi Note 13",15999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/SZ_%E6%B7%B1%E5%9C%B3_Shenzhen_shop_%E5%B0%8F%E7%B1%B3%E7%B4%85%E7%B1%B3%E5%95%86%E5%BA%97_Xiaomi_Redmi_Store_May_2024_R12S_06.jpg/330px-SZ_%E6%B7%B1%E5%9C%B3_Shenzhen_shop_%E5%B0%8F%E7%B1%B3%E7%B4%85%E7%B1%B3%E5%95%86%E5%BA%97_Xiaomi_Redmi_Store_May_2024_R12S_06.jpg"],
  ],
  "laptop": [
    ["Apple MacBook Air",84999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Macbook_Air_15_inch_-_2_%28blurred%29.jpg/330px-Macbook_Air_15_inch_-_2_%28blurred%29.jpg"],
    ["Apple MacBook Pro",149999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/MacBook_Pro_14%22_PROLED_Silver_%28Screen_On%29.png/330px-MacBook_Pro_14%22_PROLED_Silver_%28Screen_On%29.png"],
    ["Lenovo ThinkPad X1",124999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Lenovo_ThinkPad_X1_Ultrabook.jpg/330px-Lenovo_ThinkPad_X1_Ultrabook.jpg"],
    ["Lenovo Yoga",79999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Lenovo_YOGA_3_Pro_%2815356226748%29.jpg/330px-Lenovo_YOGA_3_Pro_%2815356226748%29.jpg"],
    ["Lenovo IdeaPad",39999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Lenovo_IdeaPad_320.jpg/330px-Lenovo_IdeaPad_320.jpg"],
    ["Acer Aspire",42999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Acer_Aspire_Switch_12_S_%2824109486459%29.jpg/330px-Acer_Aspire_Switch_12_S_%2824109486459%29.jpg"],
    ["Dell XPS",139999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/DELL_XPS_13_and_15_%2837080596413%29.jpg/330px-DELL_XPS_13_and_15_%2837080596413%29.jpg"],
  ],
  "tablet": [
    ["Apple iPad Air",54999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/IPad_Air_2020_%2851012790753%29.jpg/330px-IPad_Air_2020_%2851012790753%29.jpg"],
    ["Apple iPad Pro",99999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Wikipedia_on_iPad_Pro.jpg/330px-Wikipedia_on_iPad_Pro.jpg"],
    ["Samsung Galaxy Tab S9",64999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Samsung_Galaxy_Tab_S9.png/330px-Samsung_Galaxy_Tab_S9.png"],
    ["Xiaomi Pad 6",24999,"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Xiaomi_Pad_6_display.jpg/330px-Xiaomi_Pad_6_display.jpg"],
  ],
};
Object.assign(OPTIONS, MORE_OPTIONS); // real packs, from photos.js
/* Other words that should show the same options */
const OPTION_WORDS = { coke: 'cola', moisturizer: 'moisturiser', facewash: 'face wash', mobile: 'phone', iphone: 'phone', macbook: 'laptop', ipad: 'tablet', earring: 'earrings', shoe: 'shoes', sneaker: 'shoes', handbag: 'bag', earphones: 'headphones' };

/* ---------- Small helpers shared by both pages ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('ck_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ck_' + k, JSON.stringify(v)); } catch (e) {} },
};
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cheapestOffer = list => list.reduce((a, b) => (b.price < a.price ? b : a));

/* ---------- The real search page on each site, so the live price is one click away ---------- */
const SITE_SEARCH = {
  Amazon: q => `https://www.amazon.in/s?k=${q}`, 'Amazon Now': q => `https://www.amazon.in/s?k=${q}`, Flipkart: q => `https://www.flipkart.com/search?q=${q}`,
  Meesho: q => `https://www.meesho.com/search?q=${q}`, Myntra: q => `https://www.myntra.com/${q.replace(/%20/g, '-')}?rawQuery=${q}`, Nykaa: q => `https://www.nykaa.com/search/result/?q=${q}`,
  Blinkit: q => `https://blinkit.com/s/?q=${q}`, Zepto: q => `https://www.zeptonow.com/search?query=${q}`, Instamart: q => `https://www.swiggy.com/instamart/search?query=${q}`,
  BigBasket: q => `https://www.bigbasket.com/ps/?q=${q}`, Milkbasket: () => 'https://www.milkbasket.com/',
};
const siteLink = (app, name) => SITE_SEARCH[app](encodeURIComponent(name.replace(/^(Budget|Popular|Premium) /, '').replace(/[()\/%?#]/g, ' ').replace(/\s+/g, ' ').trim()));

/* ---------- Photos ----------
   The pack-photo server can take 10 seconds, so ask a fast image cache first and, if that is
   slow or fails, the original server as well. Whichever answers first is shown. */
const fastPhoto = u => (OPEN_PHOTOS.test(u) ? 'https://wsrv.nl/?w=330&output=webp&maxage=1y&url=' + encodeURIComponent(u.replace('https://', '')) : u);
const photoImg = (u, alt) => `<img src="${esc(fastPhoto(u))}" data-orig="${esc(u)}" alt="${esc(alt)}" onload="photoReady(this)" onerror="photoRetry(this)">`;
function photoReady(img) { img.classList.add('ok'); img.parentElement?.classList.remove('waiting'); }
function photoRetry(img) { // the cache failed: try the original, and give up only when that fails too
  if (img.dataset.tried) { if (img.dataset.tried === 'done') photoFailed(img); return; }
  img.dataset.tried = 'yes';
  const spare = new Image();
  spare.onload = () => { if (!img.classList.contains('ok')) img.src = spare.src; };
  spare.onerror = () => { img.dataset.tried = 'done'; if (img.complete && !img.naturalWidth) photoFailed(img); };
  spare.src = img.dataset.orig;
}
/* A dead photo link leaves the "See photos" card showing */
function photoFailed(img) { const box = img.parentElement, tag = box && box.querySelector('.opt-example'); if (tag) tag.remove(); if (box) box.classList.remove('waiting'); img.remove(); }
new MutationObserver(list => {
  if (!list.some(m => m.addedNodes.length)) return;
  document.querySelectorAll('img[data-orig]:not(.ok):not([data-seen])').forEach(img => { img.dataset.seen = '1'; setTimeout(() => { if (img.isConnected && !img.classList.contains('ok')) photoRetry(img); }, 2500); });
}).observe(document.documentElement, { childList: true, subtree: true });

/* ---------- Where and how fast each site delivers ---------- */
function loc() { return zoneFor(store.get('pin', '')); }
const siteZones = app => APPS[app].zones || (APPS[app].quick ? ALL : EVERY);
const siteHere = app => { const l = loc(); return !l || siteZones(app).includes(l.zone); };
function isAvail(o) { const l = loc(); return !l || o.zones.includes(l.zone); }

const SPEEDS = {
  quick: { icon: '⚡', name: 'Quick delivery', note: 'Today, from 10 minutes to 2 hours' },
  wait: { icon: '📦', name: 'I can wait', note: 'Tomorrow morning to a few days, more shops' },
  both: { icon: '🔄', name: 'Show me both', note: 'Compare every site together' },
};
const speedPref = () => (SPEEDS[store.get('speed', 'both')] ? store.get('speed', 'both') : 'both');
const speedOk = o => speedPref() === 'both' || APPS[o.app].fast === (speedPref() === 'quick');
/* Pages set onSpeedChange to redraw their results */
let onSpeedChange = () => {};
function setSpeed(v) { store.set('speed', v); onSpeedChange(); }
const speedBar = () => `<div class="speed-bar"><span>Delivery:</span>${Object.entries(SPEEDS).map(([k, s]) => `<button class="${k === speedPref() ? 'on' : ''}" aria-pressed="${k === speedPref()}" onclick="setSpeed('${k}')">${s.icon} ${s.name}</button>`).join('')}</div>`;

/* Asks how soon the person needs it, then carries on */
function askSpeed(then) {
  document.getElementById('ckAsk')?.remove();
  const back = document.activeElement, box = document.createElement('div');
  box.id = 'ckAsk'; box.className = 'ck-ask';
  box.innerHTML = `<div class="ck-ask-card" role="dialog" aria-modal="true" aria-labelledby="ckAskTitle">
    <button class="ck-ask-x" aria-label="Close">✕</button>
    <h3 id="ckAskTitle">🚚 When do you need it?</h3><p>We'll compare the sites that can deliver in time.</p>
    ${Object.entries(SPEEDS).map(([k, s]) => `<button class="ck-ask-opt ${k === speedPref() ? 'last' : ''}" data-speed="${k}"><span>${s.icon}</span><b>${s.name}</b><small>${s.note}</small></button>`).join('')}</div>`;
  const close = () => { box.remove(); document.removeEventListener('keydown', onKey); if (back && back.focus) back.focus({ preventScroll: true }); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  box.addEventListener('click', e => {
    const opt = e.target.closest('[data-speed]');
    if (opt) { store.set('speed', opt.dataset.speed); close(); then(); } else if (e.target === box || e.target.closest('.ck-ask-x')) close();
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(box);
  box.querySelector('.ck-ask-opt.last').focus();
}

/* ---------- Build the options for every product ---------- */
const ALL_SIZES = { shoe: ['UK 5', 'UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'], cloth: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], waist: ['28', '30', '32', '34', '36', '38'] };
/* One product sold on several sites. The same name always gives the same sites and prices. */
function listOnSites(opt, sites, sized) {
  const roll = (site, what) => CK.hash(what + site + opt.brand);
  let on = sites.filter(s => roll(s, 'stock') % 100 < (APPS[s].quick ? 60 : 85));
  for (const group of [sites.filter(s => APPS[s].fast), sites.filter(s => !APPS[s].quick)]) { // always at least one fast site and two marketplaces
    const need = group.length && APPS[group[0]].fast ? 1 : 2;
    group.filter(s => !on.includes(s)).slice(0, Math.max(0, need - group.filter(s => on.includes(s)).length)).forEach(s => on.push(s));
  }
  return on.map(app => ({ app, brand: opt.brand, img: opt.img, photo: opt.photo, example: opt.example, zones: opt.zones || siteZones(app),
    price: Math.max(5, Math.round(opt.price * ((app === 'Meesho' ? 0.84 : 0.93) + roll(app, 'price') % 15 / 100))),
    ...(sized ? { sizes: (opt.sizes || ALL_SIZES[sized]).filter(z => roll(app, z) % 100 < 75) } : {}) }));
}
const curated = word => OPTIONS[word] || OPTIONS[OPTION_WORDS[word]];
const toOpt = ([brand, price, img]) => ({ brand, price, img });

/* Catalogue products: sell each brand on more sites, and add the extra options */
for (const [key, item] of Object.entries(CATALOG)) {
  const real = PACK_PHOTOS[key] || {};
  item.offers.forEach(o => { if (real[o.brand]) o.img = real[o.brand]; o.example = !OPEN_PHOTOS.test(o.img); });
  const base = Math.min(...item.offers.map(o => o.price)), sites = CK.sellers(item.category, base), first = item.offers.slice();
  for (const brand of [...new Set(first.map(o => o.brand))]) {
    if (brand === 'Fresho') continue; // BigBasket's own brand
    const mine = first.filter(o => o.brand === brand), o = mine[0];
    const local = o.zones.length < ALL.length ? o.zones : null; // brands sold only in some cities
    const more = sites.filter(s => s !== 'Meesho' && !mine.some(m => m.app === s) && (item.category !== 'grocery' || APPS[s].quick || o.zones === EVERY));
    item.offers.push(...listOnSites({ ...o, zones: local && local.slice() }, more, item.sized));
  }
  [...(OPTIONS[key] || []), ...(CATALOG_MORE[key] || [])].forEach(o => item.offers.push(...listOnSites(toOpt(o), sites, item.sized)));
}

/* Any other product: ready-made options, or budget / popular / premium, or just the exact thing typed */
function optionsFor(name) {
  const d = CK.describe(name), t = CK.clean(name) || name.toLowerCase(), generic = d.word && CK.means(t, d.word);
  const list = d.word && curated(d.word);
  if (list) {
    const own = list.filter(o => o[0].toLowerCase().includes(d.word)), family = OPTION_WORDS[d.word] && own.length ? own : list; // "iphone" → only iPhones
    if (generic) return family.map(toOpt);
    // "gold ring" → the gold ones, "samsung phone" → the Samsungs, "iphone 15" → just that one
    const extra = t.split(' ').filter(w => (w.length > 2 || /\d/.test(w)) && !d.word.includes(w.replace(/s$/, ''))), words = n => n.toLowerCase().replace(/['’]/g, '').split(/[^a-z0-9]+/);
    const all = family.filter(o => extra.every(w => words(o[0]).some(x => x === w || (w.length > 3 && x.startsWith(w)))));
    if (all.length) return all.map(toOpt);
    const some = /\d/.test(t) ? [] : family.filter(o => extra.some(w => words(o[0]).includes(w)));
    if (some.length) return some.map(toOpt);
  }
  const label = CK.title(CK.clean(name) || name);
  if (/\d/.test(t)) return [{ brand: label, price: CK.basePrice(name), example: true, photo: [label, 0] }]; // an exact model, like "iphone 17"
  // three price levels, each with its own photo. Without a second or third photo the card says so, it never repeats one
  const more = generic ? TIER_PHOTOS[d.word] || [] : [];
  return [['Budget', 0.62, 1], ['Popular', 1, 0], ['Premium', 1.75, 2]].map(([tier, x, n]) => ({ brand: `${tier} ${label.toLowerCase()}`, price: CK.basePrice(name) * x, example: true, ...(n ? { img: more[n - 1] || '' } : { photo: [label, 0] }) }));

}
function ensureCustom(name) {
  const key = 'x_' + CK.hash(CK.clean(name) || name.toLowerCase()).toString(36);
  if (!CATALOG[key]) {
    const d = CK.describe(name);
    CATALOG[key] = { label: CK.title(name), category: d.category, emoji: d.emoji, custom: true, syn: [], offers: optionsFor(name).flatMap(o => listOnSites(o, CK.sellers(d.category, o.price, d.general, d.word))) };
    findRealPacks(key, name);
  }
  return key;
}
/* A packet we have no photo for: ask Open Food Facts for the real thing, then redraw */
const asked = {};
async function findRealPacks(key, name) {
  const d = CK.describe(name), words = (CK.clean(name) || name.toLowerCase()).split(' ').filter(w => w.length > 2);
  if (asked[key] || !words.length || (d.word && !['grocery', 'beauty'].includes(d.category)) || (d.word && CK.means(CK.clean(name) || '', d.word))) return;
  asked[key] = true;
  try {
    const r = await fetch('https://search.openfoodfacts.org/search?page_size=24&fields=product_name,brands,image_front_url&q=' + encodeURIComponent(words.join(' ')));
    if (!r.ok) return;
    const plain = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, ''), seen = new Set();
    const indian = p => /\/products\/890\//.test(p.image_front_url); // Indian barcodes start with 890
    const hits = ((await r.json()).hits || []).filter(p => p.image_front_url && p.product_name && !/[^\u0000-\u024f\u2000-\u206f]/.test(p.product_name)).filter(p => {
      const n = plain(p.product_name), all = plain([].concat(p.brands || []).join(' ') + ' ' + n);
      if (seen.has(n) || !words.every(w => all.includes(w.replace(/s$/, '')))) return false;
      return seen.add(n);
    }).sort((a, b) => indian(b) - indian(a)).slice(0, 4);
    if (!hits.length) return;
    const base = CK.basePrice(name);
    const kept = CATALOG[key].offers.filter(o => !o.example), have = new Set(kept.map(o => plain(o.brand)));
    const named = p => { const b = [].concat(p.brands || [])[0], n = p.product_name.slice(0, 50), short = b ? b.replace(/^xx:/, '').split(',')[0].replace(/-s\b/g, "'s").replace(/-/g, ' ') : '', flat = x => plain(x).replace(/ /g, ''); return CK.title(short && !flat(n).includes(flat(short)) ? short + ' ' + n : n); };
    CATALOG[key].offers = [...kept, ...hits.filter(p => !have.has(plain(named(p))) && have.add(plain(named(p)))).flatMap(p => { const brand = named(p); return listOnSites({ brand, img: p.image_front_url, price: base * (0.9 + CK.hash(brand) % 25 / 100) }, CK.sellers(d.word ? d.category : 'grocery', base, d.general, d.word)); })];
    onSpeedChange();
  } catch (e) { /* offline: the example photos stay */ }
}

const fixText = text => CK.fixSpelling(text, Object.values(CATALOG).filter(c => !c.custom).flatMap(c => [...c.syn, ...c.offers.map(o => o.brand)]));
function resolveKey(text, exact) {
  if (!exact) text = fixText(text);
  for (const [k, v] of Object.entries(CATALOG)) {
    if (v.custom) continue;
    const syn = v.syn.find(s => CK.means(text, s, v.offers.map(o => o.brand).join(' ')));
    if (syn && (!OPTIONS[k] || CK.means(text, syn))) return k; // "pearl necklace" goes on to pick the pearl ones
  }
  return ensureCustom(text);
}
const photoName = item => item.custom ? item.label : item.syn[0];

/* ---------- Option cards: one card per option, with every site's price ---------- */
const noPhoto = (item, o) => `<div class="opt-nophoto">${item.emoji || CK.describe(item.syn[0] || item.label).emoji}<a href="${esc(siteLink(o.app, o.brand))}" target="_blank" rel="noopener">See photos on ${o.app} ↗</a></div>`;
function photoBox(item, key, o, used) {
  const auto = !o.img && o.photo && !used.has('auto'), img = o.img && !used.has(o.img) ? o.img : '';
  used.add(auto ? 'auto' : img);
  const fit = item.category === 'electronics' || /openfoodfacts|openbeautyfacts/.test(img) ? 'whole' : '';
  return `<div class="opt-img ${fit} ${img ? 'waiting' : ''}" data-site="${o.app}" data-brand="${esc(o.brand)}" ${auto ? `data-ck-photo="${esc(o.photo[0])}" data-ck-n="0"` : ''}>${auto ? item.emoji || CK.describe(item.syn[0] || item.label).emoji : noPhoto(item, o)}${img ? photoImg(img, o.brand) : ''}${(auto || img) && o.example ? '<span class="opt-example">Example photo</span>' : ''}</div>`;
}

/* rowButton / cardButton: functions that return the button for one site or for the whole option */
function optionCards(key, { size, rowButton, cardButton } = {}) {
  const item = CATALOG[key], inArea = item.offers.filter(isAvail), fits = inArea.filter(o => !size || o.sizes.includes(size)), inTime = fits.filter(speedOk);
  const switched = !inTime.length && fits.length > 0, ok = switched ? fits : inTime; // nothing arrives in time: show the rest and say so
  const groups = [...new Set(ok.map(o => o.brand))].map(b => ok.filter(o => o.brand === b).sort((x, y) => x.price - y.price)).sort((x, y) => x[0].price - y[0].price);
  const why = `<div class="opt-empty">😕 Nothing here is in stock ${size ? 'in your size ' : ''}at your pincode.</div>`;
  const pin = store.get('pin', '');
  const notice = switched ? `<div class="opt-notice">${speedPref() === 'quick' ? `⚡ Quick delivery isn't available for this${pin ? ' at ' + esc(pin) : ''}, so here are the sites that take a few days.` : '📦 Only quick-delivery sites have this, so here they are.'}</div>` : '';
  const used = new Set();
  const row = o => { const a = APPS[o.app]; return `<li><span class="opt-site" style="--c:${a.color}">${a.icon} ${o.app}</span><small>${a.eta}<a href="${esc(siteLink(o.app, o.brand))}" target="_blank" rel="noopener" aria-label="See the real price of ${esc(o.brand)} on ${o.app}">Real price ↗</a></small><b>${inr(o.price)}</b>${rowButton ? rowButton(item.offers.indexOf(o), o) : ''}</li>`; };
  const html = groups.map((g, i) => `<article class="opt-card ${i === 0 ? 'best' : ''}">${i === 0 && groups.length > 1 ? '<span class="opt-tag">✅ Lowest price</span>' : ''}
    ${photoBox(item, key, g[0], used)}
    <div class="opt-body"><h4>${esc(g[0].brand)}</h4><p>${inr(g[0].price)}${g.length > 1 ? ` – ${inr(g[g.length - 1].price)}` : ''} · ${g.length} site${g.length > 1 ? 's' : ''}</p>
      <ul>${g.slice(0, 4).map(row).join('')}</ul>
      ${g.length > 4 ? `<details><summary>+ ${g.length - 4} more site${g.length > 5 ? 's' : ''}</summary><ul>${g.slice(4).map(row).join('')}</ul></details>` : ''}
      ${cardButton ? cardButton(item.offers.indexOf(g[0]), g) : ''}</div></article>`).join('');
  return { html: html ? notice + html : why, count: groups.length, sites: new Set(ok.map(o => o.app)).size };
}
