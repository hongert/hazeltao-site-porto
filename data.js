// ===== 全站内容都在这里：改文字、加项目、换图片只需要改这个文件 =====
// media 里写 images/ 或 videos/ 文件夹里的文件名；.mp4 结尾会自动当成视频
// cover 是左边卡片的小图、首页卡片和 All projects 页用的封面图
// subtitle 是左边卡片和项目页里标题下面那一行小字

window.SITE = {
	name: 'Hazel Tao',
	fullName: 'Hazel Tao',
	logoName: 'Honger (Hazel) Tao',
	email: 'heizedesign@gmail.com',
	instagram: 'sol.studioooo',
	now: [
		'MFA Graphic Design, ArtCenter College of Design (Sept 2025 – May 2027)',
		'BA Design, Washington University in St. Louis (Sept 2023 – May 2025)',
		'BFA Graphic Design, Boston University (Jan 2022 – May 2023)',
	],
	updated: '03.20.2026',
	// 左上角时钟显示的城市和时区
	city: 'Los Angeles',
	timezone: 'America/Los_Angeles',
	// 左栏 About 小卡片下面的一句话；留空就只显示 About
	about: '',
};

// ===== 幕后过程（process.html，项目页左栏的 “See process +”）=====
// 在某个项目里加 process，例如：
//   process: [
//     { n: '01', title: 'Research', text: ['一段说明文字'], rows: [['sketch_1.jpg', 'sketch_2.jpg'], ['moodboard.jpg']] },
//     { n: '02', title: 'Concept', text: [], rows: [['logo_iterations.jpg']] },
//   ],
// 图片放在 images/ 文件夹（视频 .mp4 放 videos/）。同一个 [] 里的图并排，等高。
// 没有写 process 的项目，过程页会显示 “Process coming soon.”
window.PROJECTS = [
	{
		slug: 'arboretum',
		title: 'Arboretum',
		subtitle: 'Rebrand Proposal',
		year: 2025,
		tags: ['Branding Design', 'Identity Design', 'Merchandise', 'Exhibit Design', 'Editorial Design'],
		services: ['Rebrand Proposal', 'Motion', 'Merchandise', 'Spatial', 'Website'],
		format: '',
		cover: 'GS3_FA25_HazelTao_Website4_v2.jpg',
		thumb: 'Screenshot-2026-02-13-at-11.32.01AM.png',
		media: [
			'Arboretum-Motion-Long-Final.mp4', 'GS3_FA25_-HazelTao_Promo3.mp4', 'J-A-Long-LED-Motion.mp4',
			'GS3_FA25_HazelTao_swag4.jpg', 'GS3_FA25_HazelTao_Website4_v2.jpg', 'GS3_FA25_HazelTao_Website3.jpg',
			'GS3_FA25_HazelTao_Website2.jpg', 'GS3_FA25_HazelTao_Swag2.jpg', 'GS3_FA25_HazelTao_3D-Application1.jpg',
			'GS3_FA25_-HazelTao_Spatial1.jpg',
			'Screenshot-2026-02-13-at-11.32.12AM.png', 'Screenshot-2026-02-13-at-11.32.01AM.png',
			'Arboretum-Instagram-Mockup.png', 'GS3_FA25_HazelTao_Website6.jpg', 'GS3_FA25_HazelTao_Website5.jpg',
			'GS3_FA25_HazelTao_Website7.jpg', 'GS3_FA25_-HazelTao_Swag1.jpg',
			'Arboretum_BrandBible_20-21.jpg', 'Arboretum_BrandBible_26-27.jpg', 'Arboretum_BrandBible_24-25.jpg',
			'Arboretum_BrandBible_32-33.jpg', 'Arboretum_BrandBible_50-51.jpg', 'Arboretum_BrandBible_40-41.jpg',
		],
		// 按交付内容分组排列图片（顺序和上面的 tags 一致）；第一张动态是顶部大图，属于品牌设计
		sections: [
			{ tag: 'Branding Design', rows: [
				['Screenshot-2026-02-13-at-11.32.12AM.png', 'Screenshot-2026-02-13-at-11.32.01AM.png'],
			] },
			{ tag: 'Identity Design', rows: [
				['Arboretum-Instagram-Mockup.png', 'GS3_FA25_HazelTao_Website6.jpg'],
				['GS3_FA25_HazelTao_Website5.jpg', 'GS3_FA25_HazelTao_Website7.jpg'],
			] },
			{ tag: 'Merchandise', rows: [
				['GS3_FA25_HazelTao_Swag2.jpg', 'GS3_FA25_HazelTao_3D-Application1.jpg'],
				['GS3_FA25_-HazelTao_Swag1.jpg', 'GS3_FA25_HazelTao_swag4.jpg'],
			] },
			{ tag: 'Exhibit Design', rows: [
				['J-A-Long-LED-Motion.mp4'],
				['GS3_FA25_-HazelTao_Promo3.mp4', 'GS3_FA25_HazelTao_Website3.jpg'],
				['GS3_FA25_HazelTao_Website2.jpg'],
				['GS3_FA25_HazelTao_Website4_v2.jpg', 'GS3_FA25_-HazelTao_Spatial1.jpg'],
			] },
			// Brand Bible 内页
			{ tag: 'Editorial Design', rows: [
				['Arboretum_BrandBible_20-21.jpg', 'Arboretum_BrandBible_26-27.jpg'],
				['Arboretum_BrandBible_24-25.jpg'],
				['Arboretum_BrandBible_32-33.jpg', 'Arboretum_BrandBible_50-51.jpg'],
				['Arboretum_BrandBible_40-41.jpg'],
			] },
		],
		text: [
			"A rebrand proposal for the <a href=\"https://arboretum.org/\">LA Arboretum &amp; Botanic Garden</a>, meant to reach Millennials and Gen Z across LA County. I kept the peacock and the garden’s colors, reworked rather than replaced.",
			"The letterforms stretch in different proportions, the way plants grow at different speeds. Paired with macro photography, they make the garden feel close and alive.",
			"I first planned a pop-up with weekly workshops. Then I found the Arboretum’s calendar already full: movie nights, watercolor classes. The garden wasn’t short on things to do; people my age just didn’t know about them. So the project became about visibility: merchandise, a website, and a conceptual collaboration with LA artist Jennifer Steinkamp, whose projections of trees and flowers sit between nature and spectacle.",
		],
		credits: 'Photography Credits: Yizhang Ding, Jennifer Steinkamp',
		// 过程页：一栏大图 → 两栏小图，交替排列（和 Taohe 一样，黑色模式自动换 _dark 版本）
		process: [
			{ n: '01', title: 'Logo', rows: [['Arboretum_proc_logo_explore.jpg'], ['Arboretum_proc_logo_marks.jpg', 'Arboretum_proc_logo_monogram.jpg'], ['Arboretum_proc_logo_wordmarks.jpg'], { solo: 'Arboretum_proc_logo_stencil.jpg', width: '60%' }] },
			{ n: '02', title: 'Color Palette', rows: [{ solo: 'Arboretum_proc_color.jpg', width: '60%' }] },
			{ n: '03', title: 'Pattern Exploration', rows: [['Arboretum_proc_pattern_collage.jpg'], ['Arboretum_proc_pattern_blue.jpg', 'Arboretum_proc_pattern_green.jpg'], ['Arboretum_proc_pattern_tiles.jpg'], { solo: 'Arboretum_proc_pattern_motifs.jpg', width: '60%', align: 'right' }] },
			{ n: '04', title: 'Icon', rows: [['Arboretum_proc_icon_wayfinding.jpg'], ['Arboretum_proc_icon_set.jpg', 'Arboretum_proc_icon_line.jpg']] },
			{ n: '05', title: 'Typeface', rows: [['Arboretum_proc_type_tests.jpg'], ['Arboretum_proc_type_lockups.jpg', 'Arboretum_proc_type_tagline.jpg'], ['Arboretum_proc_type_specimen.jpg'], { solo: 'Arboretum_proc_type_card.jpg', width: '60%', align: 'right' }] },
		],
	},
	{
		slug: 'taohe',
		title: 'Taohe',
		subtitle: 'Branding Design',
		year: 2026,
		tags: ['Branding Design', 'Digital Design', 'Stationery', 'Packaging', 'Brand Application', 'Product Photography'],
		services: ['Brand Strategy', 'Identity System', 'Packaging', 'E-commerce', 'Social'],
		format: '',
		cover: 'Taohe_social_3.jpg',
		thumb: 'Taohe_logo_motion_frame.jpg',
		media: [
			'Taohe_logo_motion_FIN.mp4',
			'Taohe_mobile_site_v3.mp4', 'Taohe_social_3.jpg', 'Taohe_Instagram_Story.jpg', 'Taohe_product_web-copy.jpg',
			'Taohe_Stationary_Mockup.jpg', 'Taohe_pencil_mockup.jpg', 'Taohe_File_envelope.jpg', 'Taohe_PostCard_Mockup.jpg',
			'Taohe_package.jpg', 'Taohe_tape_mockup.jpg', 'taohe_boxes.jpg',
			'Taohe_StoreFront_week12.jpg', 'Taohe_StoreFront_3.jpg', 'TaoheHM_wrapping.jpg', 'taohe-hm_envelope.jpg', 'taohe-hm_shoppingbag.jpg', 'Taohe_DSCF0250.jpg', 'Taohe_DSCF0267.jpg',
			'Taohe_DSCF0187.jpg', 'Taohe_DSCF0008.jpg', 'Taohe_DSCF0083.jpg', 'Taohe_DSCF0132.jpg', 'Taohe_DSCF0263.jpg', 'Taohe_DSCF0221.jpg',
		],
		// 按交付内容分组；顶部的 logo 动态属于品牌设计
		sections: [
			{ tag: 'Digital Design', rows: [
				['Taohe_mobile_site_v3.mp4'],
				['Taohe_social_3.jpg', 'Taohe_Instagram_Story.jpg'],
				['Taohe_product_web-copy.jpg'],
			] },
			{ tag: 'Stationery', rows: [
				['Taohe_Stationary_Mockup.jpg'],
				['Taohe_pencil_mockup.jpg', 'Taohe_File_envelope.jpg'],
				['Taohe_PostCard_Mockup.jpg'],
			] },
			{ tag: 'Packaging', rows: [
				['Taohe_package.jpg', 'Taohe_tape_mockup.jpg'],
				['taohe_boxes.jpg'],
			] },
			// 和 Herman Miller 的合作：店面、室内、包装、吊牌
			{ tag: 'Brand Application', rows: [
				['Taohe_StoreFront_week12.jpg'],
				['Taohe_StoreFront_3.jpg', 'TaoheHM_wrapping.jpg'],
				['taohe-hm_envelope.jpg', 'taohe-hm_shoppingbag.jpg'],
				['Taohe_DSCF0250.jpg', 'Taohe_DSCF0267.jpg'],
			] },
			{ tag: 'Product Photography', rows: [
				['Taohe_DSCF0187.jpg', 'Taohe_DSCF0008.jpg'],
				['Taohe_DSCF0083.jpg'],
				['Taohe_DSCF0132.jpg', 'Taohe_DSCF0263.jpg'],
				['Taohe_DSCF0221.jpg'],
			] },
		],
		text: [
			"My family dyes wool in Puyuan, China’s sweater town. When we started making our own ready-to-wear, I noticed almost no one was working with yak wool, and in the U.S. most shoppers have barely heard of it. TAOHE is the brand I built to fill that gap.",
			"Luxury cashmere tends to speak in thin, delicate serifs. TAOHE goes the other way: heavy letterforms that carry the warmth and weight of yak wool, rising and falling like the Tibetan mountains.",
		],
		credits: 'Photography Credits: Kin Codel, Hazel Tao. Creative Director: Zaul Ocana',
		// 幕后过程（process.html?p=taohe）：Logo / 视觉元素 / 色彩，每类按 那曲 NÁKU → Alt.340 → TAOHE 三个方向
		process: [
			// 01 实地调研视频（从项目页移来）；之后 节奏：一栏大图 → 两栏小图，交替排列；方向依次是 那曲 NÁKU、Alt. 340、TAOHE
			{ n: '01', title: 'Field Research', rows: [['Taohe_field_0079.mp4'], ['Taohe_field_0021.mp4'], ['Taohe_field_0086.mp4'], ['Taohe_field_C9054c.mp4', 'Taohe_field_C9025b.mp4'], ['Taohe_field_C9044b.mp4'], ['Taohe_field_C8984.mp4']] },
			{ n: '02', title: 'Logo', rows: [['Taohe_proc_naku_logo.jpg'], ['Taohe_proc_alt_logo.jpg', 'Taohe_proc_taohe_logo.jpg']] },
			{ n: '03', title: 'Visual Elements', rows: [['Taohe_proc_naku_pattern.jpg'], ['Taohe_proc_alt_pattern.jpg', 'Taohe_proc_taohe_pattern.jpg']] },
			{ n: '04', title: 'Color Palette', rows: [['Taohe_proc_naku_color.png'], ['Taohe_proc_alt_color.png', 'Taohe_proc_taohe_color.png']] },
		],
	},
	{
		slug: 'held-still',
		title: 'Held Still',
		subtitle: 'Exhibition Design',
		year: 2026,
		tags: ['Exhibit Design', 'Book Design'],
		services: ['Exhibition Identity', 'Poster', 'Merchandise', 'Motion'],
		format: '',
		cover: 'Heldstill_display3.JPG',
		syncVideos: true,
		credits: 'Image Credits: Sarah Ball, Eska Marsh, Irving Penn, Paula Siebra, Nicolas Party, Lucas Blalock, Rachel Ruysch, Michael Borremans',
		thumb: 'HeldStill_Flag.jpg',
		media: [
			'HeldStill_Flag.jpg', 'HeldStill_BigFlag.jpg', 'Heldstill_display3.JPG', 'HeldStill_Ticket.jpg',
			'HeldStill_IDCard.jpg', 'Heldstill_display_3.jpg', 'Heldstill_display_5.jpg', 'Heldstill_display_4.jpg',
			'Heldstill_display_6.jpg',
			'HeldStill_FlipThrough-copy.mp4', 'HeldStill_FlipThrough-copy-2.mp4', 'HeldStill_FlipThrough-copy-3.mp4',
			'HeldStill_FlipThrough-copy-4.mp4', 'HeldStill_FlipThrough-copy-5.mp4', 'HeldStill_FlipThrough-copy-6.mp4',
		],
		// 按交付内容分组；顶部旗帜属于展览设计
		heroTag: 'Exhibit Design',
		sections: [
			{ tag: 'Exhibit Design', rows: [
				['HeldStill_BigFlag.jpg'],
				['Heldstill_display3.JPG', 'HeldStill_Ticket.jpg'],
				['HeldStill_IDCard.jpg'],
			] },
			{ tag: 'Book Design', rows: [
				['Heldstill_display_3.jpg'],
				['Heldstill_display_5.jpg', 'Heldstill_display_4.jpg'],
				['Heldstill_display_6.jpg'],
				['HeldStill_FlipThrough-copy.mp4', 'HeldStill_FlipThrough-copy-2.mp4'],
				['HeldStill_FlipThrough-copy-3.mp4', 'HeldStill_FlipThrough-copy-4.mp4'],
				['HeldStill_FlipThrough-copy-5.mp4', 'HeldStill_FlipThrough-copy-6.mp4'],
			] },
		],
		text: [
			"Years ago, I painted a still life and started with the hydrangea, because it would wilt first. The finished canvas showed everything at its best, but each object was caught at a different moment. That is what draws me to still life: it looks frozen, yet time passed the whole time it was painted. Held Still: When Time Becomes Visible gathers eight artists, from Rachel Ruysch in the 17th century to Lucas Blalock today.",
			"The identity is built on the frame: a pair of diagonal corners, like the edges of a canvas, that hold each work across posters, banners, tickets, and merchandise.",
			"The catalog is a long, narrow book of more than 200 pages, a push back against the big square gallery book. My first layouts set the text in static blocks; feedback pushed me to arrange it the way objects sit in a still life.",
		],
	},
	{
		slug: 'edge-of-visibility',
		title: 'Edge of Visibility',
		subtitle: 'Exhibit Design',
		year: 2025,
		tags: ['Identity Design', 'Exhibit Design'],
		services: ['Installation', 'Poster Series', 'Typography', 'Motion'],
		format: '',
		cover: 'EdgeOfVisibility_Mockup_08.png',
		thumb: 'EdgeOfVisibility_Mockup_14.png',
		media: [
			'EdgeOfVisibility_Motion_03.mp4', 'EdgeOfVisibility_Mockup_13.png',
			'EdgeOfVisibility_Mockup_14.png', 'EdgeOfVisibility_Mockup_02.png', 'EdgeOfVisibility_Mockup_01.png',
		],
		// 按交付内容分组；顶部手机动态属于视觉识别
		heroTag: 'Identity Design',
		sections: [
			{ tag: 'Identity Design', rows: [
				['EdgeOfVisibility_Mockup_13.png'],
			] },
			{ tag: 'Exhibit Design', rows: [
				['EdgeOfVisibility_Mockup_14.png', 'EdgeOfVisibility_Mockup_02.png'],
				['EdgeOfVisibility_Mockup_01.png'],
			] },
		],
		text: [
			"Watching JR’s documentary Paper and Glue, I realized designers have a kind of superpower: we don’t need to be present for our work to affect people. JR’s portraits, pasted onto prison walls, changed how inmates saw the world outside. I wanted to do something similar for people who pass things every day without really seeing them.",
			"The project is built around Biomorphism, a movement grounded in organic forms like shells and cells. Type became the image: letters stretch and compress like growing forms, and the O’s in BIOMORPHISM turn into a shell and a sea urchin.",
			"The brief allowed black, white, and one other color. I went back and forth between brown and yellow before choosing yellow: lively and untraditional. The system runs across gallery walls, LED screens, and billboards, asking people to slow down and notice what they have missed.",
		],
	},
	{
		slug: 'sweetness-in-four-seasons', hidden: true, // 暂时不在网站上显示
		title: 'Sweetness in Four Seasons',
		subtitle: 'Risograph Design',
		year: 2026,
		tags: ['Calendar Design'],
		services: ['Print Design', 'Risograph', 'Calendar'],
		format: '',
		cover: 'IMG_5826.jpg',
		thumbPos: '61% 50%',
		media: [
			'IMG_5826.jpg',
			'Riso_scan_00.jpg', 'Riso_scan_01.jpg', 'Riso_scan_02.jpg',
			'Riso_scan_03.jpg', 'Riso_scan_04_straight.jpg', 'Riso_scan_05.jpg',
			'Riso_scan_06.jpg', 'Riso_scan_07.jpg', 'Riso_scan_08.jpg',
			'Riso_scan_09.jpg', 'Riso_scan_10.jpg', 'Riso_scan_11.jpg',
			'Riso_scan_12.jpg',
		],
		mat: true,
		// 两张一排，只有 6 月是整行大图
		rows: [
			['Riso_scan_00.jpg', 'Riso_scan_01.jpg'],
			['Riso_scan_02.jpg', 'Riso_scan_03.jpg'],
			['Riso_scan_04_straight.jpg', 'Riso_scan_05.jpg'],
			['Riso_scan_06.jpg'],
			['Riso_scan_07.jpg', 'Riso_scan_08.jpg'],
			['Riso_scan_09.jpg', 'Riso_scan_10.jpg'],
			['Riso_scan_11.jpg', 'Riso_scan_12.jpg'],
		],
		text: [
			'Sweetness In Four Season is a limited-edition desktop calendar project exploring the intersections of time, nature, and print craftsmanship. Centered around the concept of "phenological slices of time," the project translates the unique weather patterns, seasonal fruits, and emotional resonance of each month into abstract geometric compositions and distinct RISO spot-color overlays.',
		],
	},
	{
		slug: 'pied-piper', hidden: true, // 暂时不在网站上显示
		title: 'Pied Piper',
		subtitle: 'Album Design',
		year: 2024,
		tags: ['Album Design', 'Merchandise'],
		services: ['Illustration', 'Album Art'],
		format: '',
		cover: 'PiedPiper_vinyl_set.png',
		thumb: 'PiedPiper_CD_cover.jpg',
		media: ['PiedPiper_vinyl_set.png', 'FINALp3.png', 'FINALp4.jpg', 'FINALp5-copy.png'],
		text: [
			'<i>Pied Piper</i> creates a cohesive visual system for a Red Velvet-inspired album by illustrating a storyline based on key lyrics from five selected songs: “Cosmic,” “Peek-A-Boo,” “Bad Boy,” “Russian Roulette,” and “Feel My Rhythm.” Drawing from a personal concept of two contrasting realms—the gray, numbing Old World and the vibrant, dreamlike New World—the five illustrations visually narrate a transformation. Through symbolic imagery and evolving color palettes, the project shows Red Velvet’s members breaking through the bleakness, seducing the inhabitants into a utopia, and ultimately blending the two worlds into one cohesive vision.',
		],
	},
	{
		slug: 'serenseek',
		title: '‘Serenseek’ 寻真',
		subtitle: 'Branding Design',
		year: 2024,
		tags: ['Environmental', 'Branding Design', 'Packaging'],
		services: ['Branding Design', 'Spatial', 'Packaging', 'Stationery'],
		format: '',
		cover: 'Serenseek_main.png',
		thumb: 'Serenseek_main.png',
		media: [
			'Serenseek_main.png', 'Serenseek_scene1.png', 'Serenseek_scene5_v2.png', 'Serenseek_cup_hand.png',
			'Serenseek_flatlay.png', 'Serenseek_scene8.png', 'Serenseek_scene10.png',
			'Serenseek_scene9.png', 'Serenseek_scene11.jpg',
		],
		// 按交付内容分组；顶部招牌属于空间设计
		heroTag: 'Environmental',
		sections: [
			{ tag: 'Environmental', rows: [
				['Serenseek_scene5_v2.png'],
				['Serenseek_scene8.png', 'Serenseek_scene10.png'],
				['Serenseek_scene9.png'],
			] },
			{ tag: 'Branding Design', rows: [
				['Serenseek_flatlay.png'],
				['Serenseek_scene11.jpg'],
			] },
			{ tag: 'Packaging', rows: [
				['Serenseek_scene1.png', 'Serenseek_cup_hand.png'],
			] },
		],
		text: [
			"My father loves tea, but whenever he visits me in the U.S., the only place he can enjoy it is my living room. There is a coffee shop on every corner and almost nowhere to sit down with tea. Serenseek is the teahouse I wish he had.",
			"The name joins serene and seek. Its Chinese name, 寻真, means “seeking truth”: finding your true self, and a promise that the tea is genuine. The palette comes straight from the leaves: white, green, and black tea.",
			"I set Serenseek in New York, for people who grab coffee on the go and could reach for tea the same way. Instead of classic tea motifs, I chose abstract gradient shapes, so the brand feels contemporary but calm: a place to slow down in a chaotic city.",
		],
	},
	{
		slug: 'wuzhen-theater-festival', hidden: true, // 暂时不在网站上显示
		title: 'Wuzhen Theater Festival',
		subtitle: 'Branding Design',
		year: 2024,
		tags: ['Branding Design', 'Identity Design', 'Catalog Design'],
		services: ['Branding Design', 'Identity System'],
		format: '',
		cover: 'Wuzhen_main_cropped.png',
		thumb: 'Wuzhen_flag_display.png',
		media: ['Wuzhen_main_cropped.png', 'FINALp3-2.jpg', 'FINALp4.jpeg'],
		text: [
			'This branding project reimagines the visual identity of the Wuzhen Theatre Festival, an international celebration of performance and art held in the rapidly modernizing city of Wuzhen, China. As a native of the region, I was inspired to create a design system that reflects the city’s growing global presence and cultural vibrancy. Moving away from the outdated water-ink textures and muddled logo of past years, my new design embraces bold colors, simplified shapes, and theatrical motifs to capture the festival’s spirit of joy, openness, and creativity.',
		],
	},
	{
		slug: 'huayings-recipe',
		title: 'Huaying’s Recipe',
		subtitle: 'Print Design',
		year: 2024,
		tags: ['Print Design', 'Calendar Design'],
		services: ['Calendar', 'Illustration', 'Print Design'],
		format: '',
		cover: 'Huaying_main.png',
		thumb: 'Huaying_calendar_unfolded.png',
		media: ['Huaying_main.png', 'FINALp2-03.png', 'FINALp2-04.png'],
		text: [
			"A red-and-green paper calendar hung on my grandmother’s kitchen wall. She tore off a page every day and folded each one into a little box we used as bone dishes at dinner. Huaying always said she wanted to teach me all her best dishes, but we never had the chance. <i>Huaying’s Recipe</i> turns that calendar into the recipes she meant to pass down.",
			"Each month holds one of her signature dishes, ordered by season and festival. Drunken chicken only comes once the weather turns cold, because it rests at room temperature and would spoil in the heat.",
			"I chose Risograph before I started designing; its warm inks bring back her kitchen and the red apron she always wore. The calendar unfolds like an accordion into one long strip, so it can hang on the wall just like her old one.",
		],
	},
	{
		slug: 'find-your-voice',
		title: 'Find Your Voice',
		subtitle: 'Editorial Design',
		year: 2024,
		tags: ['Booklet Design'],
		services: ['Editorial Design', 'Typography'],
		format: '22×11”',
		cover: 'Interconnection.png',
		thumb: 'Interconnection.png',
		media: [
			'Interconnection.png',
			'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_3.jpg', '1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_4.jpg',
			'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_5.jpg', '1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_6.jpg',
			'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_7.jpg', '1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_8.jpg',
			'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_9.jpg', '1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_10.jpg',
			'1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_11.jpg', '1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_12.jpg',
		],
		// 图片节奏：通栏和两张并排交替
		rows: [
			['1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_3.jpg'],
			['1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_4.jpg', '1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_5.jpg'],
			['1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_6.jpg'],
			['1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_7.jpg', '1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_8.jpg'],
			['1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_9.jpg'],
			['1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_10.jpg'],
			['1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_11.jpg', '1771977244038-086e7f39-f791-4595-a5f4-bbad5819a0a6_12.jpg'],
		],
		text: [
			"“My mom told me I was born to applaud.” That first line of a speech by Nirvana’s drummer, Dave Grohl, pulled me in right away. Grunge was about as far from my taste as music gets, which made it the right challenge. The speech tells how the band found its own voice, and the booklet takes its title from that.",
			"My one rule was no rules. David Carson showed that design can be loud and break the grid, so I cut up, collaged, and layered the type to carry the grit of grunge.",
			"The palette stays mostly black and red, with a touch of blue; the limit gave me more freedom with images and type. Each page is square, so holding the booklet feels like holding a vinyl record.",
		],
	},
	{
		slug: 'lume', hidden: true, // 暂时不在网站上显示
		title: 'Lume',
		subtitle: 'Branding Design',
		year: 2024,
		tags: ['Identity Design'],
		services: ['Branding Design', 'Editorial Design', 'Stationery'],
		format: '',
		cover: 'Lume-Front-Cover-Mockuo.jpg',
		thumb: 'Lume-Busniess-Card-Mockup.jpg',
		solo: ['Lume-Spread-Mockuop.jpg'],
		media: [
			'SP25-Lume-Statement-Page.jpg',
			'Lume-Busniess-Card-Mockup.jpg', 'Lume-Busniess-Card-Mockup-2.jpg',
			'Lume-Front-Cover-Mockuo.jpg', 'Lume-Inner-Spread-Mockup.jpg', 'Lume-Spread-Mockuop.jpg',
		],
		text: [
			'Lume is a semi-branding project designed to provide thoughtful services for pet funerals. Although I am not a pet owner myself, being surrounded by friends and family who are has made me aware of the need for aftercare services that are visible, dignified, and well-established.',
			'Lume does not aim to depict death in a desperate or hopeless way. Instead, the brand seeks to provide a sense of comfort, reassurance, and reliability. This is primarily achieved through transparency, layered visual elements, and subtle, muted design choices. The goal is to create an identity that feels gentle, trustworthy, and emotionally supportive, offering a meaningful experience for pet owners navigating a difficult time.',
		],
	},
];
