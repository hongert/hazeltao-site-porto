// 图片尺寸（宽/高），用于网格排版。新加图片可以不写，会按横图处理
window.SIZES = {
	'Taohe_proc_naku_color.png': [1600, 474],
	'Taohe_proc_naku_color_dark.png': [1600, 474],
	'Taohe_proc_alt_color.png': [1600, 1104],
	'Taohe_proc_alt_color_dark.png': [1600, 1104],
	'Taohe_proc_taohe_color.png': [1600, 857],
	'Taohe_proc_taohe_color_dark.png': [1600, 857],
	'Taohe_proc_alt_logo.jpg': [1600, 1395],
	'Taohe_proc_alt_logo_dark.jpg': [1600, 1395],
	'Taohe_proc_alt_pattern.jpg': [1600, 386],
	'Taohe_proc_alt_pattern_dark.jpg': [1600, 386],
	'Taohe_proc_naku_logo.jpg': [1600, 806],
	'Taohe_proc_naku_logo_dark.jpg': [1600, 806],
	'Taohe_proc_naku_pattern.jpg': [1600, 552],
	'Taohe_proc_naku_pattern_dark.jpg': [1600, 552],
	'Taohe_proc_taohe_logo.jpg': [1600, 1128],
	'Taohe_proc_taohe_logo_dark.jpg': [1600, 1128],
	'Taohe_proc_taohe_pattern.jpg': [1600, 603],
	'Taohe_proc_taohe_pattern_dark.jpg': [1600, 603],
	'Taohe_field_0079.mp4': [1920, 1080],
	'Taohe_field_C9054c.mp4': [1920, 1080],
	'Taohe_field_C9025b.mp4': [1920, 1080],
	'Taohe_field_C9044b.mp4': [1920, 1080],
	'Taohe_field_C9054.mp4': [1920, 1080],
	'Taohe_field_C9025.mp4': [1920, 1080],
	'Taohe_field_C9044.mp4': [1920, 1080],
	'Taohe_field_C8986.mp4': [1920, 1080],
	'Taohe_field_C8984.mp4': [1920, 1080],
	'Taohe_field_0021.mp4': [1920, 1080],
	'Taohe_field_0086.mp4': [1920, 1080],
	'HeldStill_FlipThrough-copy.mp4': [1920, 1080],
	'HeldStill_FlipThrough-copy-2.mp4': [1920, 1080],
	'HeldStill_FlipThrough-copy-3.mp4': [1920, 1080],
	'HeldStill_FlipThrough-copy-4.mp4': [1920, 1080],
	'HeldStill_FlipThrough-copy-5.mp4': [1920, 1080],
	'HeldStill_FlipThrough-copy-6.mp4': [1920, 1080],
	'Arboretum_BrandBible_20-21.jpg': [4608, 2880],
	'Arboretum_BrandBible_24-25.jpg': [4608, 2880],
	'Arboretum_BrandBible_26-27.jpg': [4608, 2880],
	'Arboretum_BrandBible_32-33.jpg': [4608, 2880],
	'Arboretum_BrandBible_40-41.jpg': [4608, 2880],
	'Arboretum_BrandBible_50-51.jpg': [4608, 2880],
	'Serenseek_scene5_v2.png': [4928, 3264],
	'Serenseek_scene11.jpg': [1500, 1000],
	'Serenseek_flatlay.png': [6738, 4968],
	'Serenseek_scene8.png': [3000, 4500],
	'Serenseek_scene9.png': [4200, 2800],
	'Serenseek_scene10.png': [3300, 4530],
	'Serenseek_cup_hand.png': [3000, 4500],
	'Serenseek_scene1.png': [4500, 3200],
	'Riso_scan_00.jpg': [4289, 1908],
	'Riso_scan_01.jpg': [4249, 1931],
	'Riso_scan_02.jpg': [4282, 1936],
	'Riso_scan_03.jpg': [4272, 1943],
	'Riso_scan_04_straight.jpg': [4084, 1815],
	'Riso_scan_05.jpg': [4219, 1904],
	'Riso_scan_06.jpg': [4296, 1897],
	'Riso_scan_07.jpg': [4291, 1966],
	'Riso_scan_08.jpg': [4313, 1946],
	'Riso_scan_09.jpg': [4276, 1968],
	'Riso_scan_10.jpg': [4290, 1948],
	'Riso_scan_11.jpg': [4291, 1954],
	'Riso_scan_12.jpg': [4304, 1936],
	'Wuzhen_main_cropped.png': [4804, 2684],
	'Serenseek_main.png': [3000, 2001],
	'PiedPiper_vinyl_set.png': [3750, 2500],
	'Huaying_main.png': [6000, 4000],
	'GS3_FA25_-HazelTao_Promo3.mp4': [1080, 1920],
	'Arboretum-Motion-Long-Final.mp4': [2254, 1456],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_10.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_11.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_12.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_3.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_4.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_5.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_6.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_7.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_8.jpg': [1024, 512],
	'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_9.jpg': [1024, 512],
	'Arboretum-Instagram-Mockup.png': [2000, 1500],
	'EdgeOfVisibility_Mockup_01.png': [2000, 1430],
	'EdgeOfVisibility_Mockup_02.png': [2000, 1334],
	'EdgeOfVisibility_Mockup_08.png': [2000, 1500],
	'EdgeOfVisibility_Mockup_13.png': [2000, 995],
	'EdgeOfVisibility_Mockup_14.png': [2000, 1334],
	'FINALp2-03.png': [2000, 1125],
	'FINALp2-04.png': [2000, 1125],
	'FINALp3-2.jpg': [2000, 1125],
	'FINALp3.png': [2000, 1125],
	'FINALp4.jpeg': [2000, 1125],
	'FINALp4.jpg': [2000, 1125],
	'FINALp5-copy.png': [2000, 1125],
	'GS3_FA25_-HazelTao_Spatial1.jpg': [2000, 1495],
	'GS3_FA25_-HazelTao_Swag1.jpg': [2000, 1333],
	'GS3_FA25_HazelTao_3D-Application1.jpg': [2000, 3000],
	'GS3_FA25_HazelTao_Swag2.jpg': [2000, 3000],
	'GS3_FA25_HazelTao_Website2.jpg': [2000, 1589],
	'GS3_FA25_HazelTao_Website3.jpg': [2000, 1589],
	'GS3_FA25_HazelTao_Website4_v2.jpg': [2000, 1500],
	'GS3_FA25_HazelTao_Website5.jpg': [2000, 1589],
	'GS3_FA25_HazelTao_Website6.jpg': [2000, 1500],
	'GS3_FA25_HazelTao_Website7.jpg': [2000, 1589],
	'GS3_FA25_HazelTao_swag4.jpg': [2000, 1600],
	'HeldStill_BigFlag.jpg': [2000, 1333],
	'HeldStill_Flag.jpg': [2000, 1333],
	'HeldStill_IDCard.jpg': [2000, 1165],
	'HeldStill_Juice.jpg': [2000, 2999],
	'HeldStill_Ticket.jpg': [2000, 1295],
	'HeldStill_Tote.jpg': [2000, 2996],
	'Heldstill_display3.JPG': [2000, 1500],
	'Heldstill_display_3.jpg': [2000, 1500],
	'Heldstill_display_4.jpg': [2000, 1500],
	'Heldstill_display_5.jpg': [2000, 1500],
	'Heldstill_display_6.jpg': [2000, 1500],
	'IMG_5826.jpg': [2000, 1125],
	'Interconnection.png': [2000, 1500],
	'Lume-Busniess-Card-Mockup-2.jpg': [2000, 1511],
	'Lume-Busniess-Card-Mockup.jpg': [2000, 1333],
	'Lume-Front-Cover-Mockuo.jpg': [2000, 1335],
	'Lume-Inner-Spread-Mockup.jpg': [2000, 1335],
	'Lume-Spread-Mockuop.jpg': [2000, 1335],
	'Riso_calander_display.jpg': [2000, 1500],
	'Riso_calander_display2.jpg': [2000, 1500],
	'Riso_calander_display3.jpg': [2000, 1500],
	'Riso_calander_display4.jpg': [2000, 1500],
	'Riso_calander_display5.jpg': [2000, 1500],
	'SP25-Lume-Statement-Page.jpg': [2000, 1294],
	'SP26_Type4_FIN.jpg': [2000, 3000],
	'Screenshot-2026-02-13-at-11.32.01AM.png': [1908, 1356],
	'Screenshot-2026-02-13-at-11.32.12AM.png': [1894, 1334],
	'Taohe_File_envelope.jpg': [2000, 1500],
	'Taohe_Stationary_Mockup.jpg': [2000, 1587],
	'Taohe_lookbook_cover_mockup.jpg': [2000, 1333],
	'Taohe_lookbook_mockup2.jpg': [2000, 1333],
	'Taohe_pencil_mockup.jpg': [2000, 1503],
	'Taohe_product_web-copy.jpg': [2000, 1333],
	'Taohe_social_3.jpg': [2000, 1334],
	'Taohe_tape_mockup.jpg': [2000, 1333],
	'Utopia-Poster--for-Print-24x36-01.jpg': [2000, 3000],
	'Utopia-Poster--for-Print-24x36-04.jpg': [2000, 3000],
	'taohe-hm_envelope.jpg': [2000, 1500],
	'taohe-hm_shoppingbag.jpg': [2000, 1467],
	'taohe_boxes.jpg': [2000, 1500],
	'taohe_social2.jpg': [2000, 1334],
};

window.SIZES['J-A-Long-LED-Motion.mp4'] = window.SIZES['J-A-Long-LED-Motion.mp4'] || [1400, 923];

window.SIZES['Taohe_socialmedia-02.jpg'] = [1344, 2854];
window.SIZES['Taohe_socialmedia-04.jpg'] = [1344, 2854];
window.SIZES['Taohe_DSCF0263.jpg'] = [2048, 1903];
window.SIZES['Taohe_package.jpg'] = [2400, 2400];
window.SIZES['Taohe_StoreFront_week12.jpg'] = [2576, 1717];
window.SIZES['Taohe_StoreFront_3.jpg'] = [2576, 1711];
window.SIZES['TaoheHM_wrapping.jpg'] = [2576, 2576];
window.SIZES['Taohe_DSCF0250.jpg'] = [2400, 1800];
window.SIZES['Taohe_DSCF0267.jpg'] = [2400, 1748];
window.SIZES['Taohe_DSCF0187.jpg'] = [1800, 2400];
window.SIZES['Taohe_DSCF0008.jpg'] = [2400, 1800];
window.SIZES['Taohe_DSCF0083.jpg'] = [2400, 1800];
window.SIZES['Taohe_DSCF0132.jpg'] = [2400, 1800];
window.SIZES['Taohe_DSCF0221.jpg'] = [2400, 1800];
window.SIZES['Taohe_ins_mockup.mp4'] = [2400, 1600];
window.SIZES['Taohe_Instagram_Mockup.jpg'] = [2000, 1500];
window.SIZES['Taohe_ins_mockup_v2.mp4'] = [2400, 1600];
window.SIZES['Taohe_PostCard_Mockup.jpg'] = [2400, 1714];
window.SIZES['Taohe_mobile_site.mp4'] = [2160, 1440];
window.SIZES['Taohe_Instagram_Story.jpg'] = [660, 1200];
window.SIZES['Taohe_mobile_site_v3.mp4'] = [2160, 1440];
// Arboretum 过程页
window.SIZES['Arboretum_proc_color.jpg'] = [2191, 2400];
window.SIZES['Arboretum_proc_icon_line.jpg'] = [2131, 2400];
window.SIZES['Arboretum_proc_icon_line_dark.jpg'] = [2131, 2400];
window.SIZES['Arboretum_proc_icon_set.jpg'] = [2400, 1280];
window.SIZES['Arboretum_proc_icon_set_dark.jpg'] = [2400, 1280];
window.SIZES['Arboretum_proc_icon_wayfinding.jpg'] = [2400, 1604];
window.SIZES['Arboretum_proc_icon_wayfinding_dark.jpg'] = [2400, 1604];
window.SIZES['Arboretum_proc_logo_explore.jpg'] = [2400, 1874];
window.SIZES['Arboretum_proc_logo_explore_dark.jpg'] = [2400, 1874];
window.SIZES['Arboretum_proc_logo_marks.jpg'] = [740, 1771];
window.SIZES['Arboretum_proc_logo_marks_dark.jpg'] = [740, 1771];
window.SIZES['Arboretum_proc_logo_monogram.jpg'] = [2400, 1935];
window.SIZES['Arboretum_proc_logo_monogram_dark.jpg'] = [2400, 1935];
window.SIZES['Arboretum_proc_logo_stencil.jpg'] = [1264, 379];
window.SIZES['Arboretum_proc_logo_stencil_dark.jpg'] = [1264, 379];
window.SIZES['Arboretum_proc_logo_wordmarks.jpg'] = [2400, 1691];
window.SIZES['Arboretum_proc_logo_wordmarks_dark.jpg'] = [2400, 1691];
window.SIZES['Arboretum_proc_pattern_blue.jpg'] = [2053, 2400];
window.SIZES['Arboretum_proc_pattern_collage.jpg'] = [2388, 2400];
window.SIZES['Arboretum_proc_pattern_collage_dark.jpg'] = [2388, 2400];
window.SIZES['Arboretum_proc_pattern_green.jpg'] = [2053, 2400];
window.SIZES['Arboretum_proc_pattern_motifs.jpg'] = [2400, 2300];
window.SIZES['Arboretum_proc_pattern_motifs_dark.jpg'] = [2400, 2300];
window.SIZES['Arboretum_proc_pattern_tiles.jpg'] = [2400, 1910];
window.SIZES['Arboretum_proc_pattern_tiles_dark.jpg'] = [2400, 1910];
window.SIZES['Arboretum_proc_type_card.jpg'] = [2400, 1893];
window.SIZES['Arboretum_proc_type_card_dark.jpg'] = [2400, 1893];
window.SIZES['Arboretum_proc_type_lockups.jpg'] = [2400, 1852];
window.SIZES['Arboretum_proc_type_lockups_dark.jpg'] = [2400, 1852];
window.SIZES['Arboretum_proc_type_specimen.jpg'] = [2400, 1323];
window.SIZES['Arboretum_proc_type_specimen_dark.jpg'] = [2400, 1323];
window.SIZES['Arboretum_proc_type_tagline.jpg'] = [2400, 1903];
window.SIZES['Arboretum_proc_type_tagline_dark.jpg'] = [2400, 1903];
window.SIZES['Arboretum_proc_type_tests.jpg'] = [2400, 1624];
window.SIZES['Arboretum_proc_type_tests_dark.jpg'] = [2400, 1624];
