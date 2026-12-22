
const publications = [
    {
        title: "CallEEG: Sharing Cognitive Engagement to Support Mutual Awareness in Video-Mediated Communication",
        authors: "Sieun Kim, Zhiyu Jia, Kevin Qu, Cherilyn Surianto, Kai Kin Sou, Felix Lu, Yiyue Luo, Junyi Zhu",
        venue: "In Proceedings of ACM CHI 2027 (To appear)",
        thumbnail: "chi27_calleeg.png",
        links: {},
    },
    {
        title: "ActiFlow: Active Bed-Frame Vibration Sensing for Sleep Respiratory Airflow Monitoring",
        authors: "Jiale Zhang, Shufeng Yin, Lingxiao Yang, Amanda Xia, Kaiyi Guo, Yuyan Wu, Daniel Vena, Yiyue Luo, Pei Zhang, Junyi Zhu",
        venue: "In Proceedings of ACM CHI 2027 (To appear)",
        thumbnail: "chi27_actiflow.png",
        links: {},
    },
    {
        title: "RespiraFrame: On-Frame Respiratory Monitoring via Electrical Impedance Tomography and Bone-Conduction Acoustics",
        authors: "Kaiyi Guo, Shufeng Yin, Jiale Zhang, Yizhe Shen, Zuchen Li, Junyi Zhu",
        venue: "In Proceedings of ACM CHI 2027 (To appear)",
        thumbnail: "chi27_respiraframe.png",
        links: {},
    },
    {
        title: "SleepVibe: Sleep Stage Monitoring Through Active Bed-Frame Vibration",
        authors: "Jiale Zhang, Shufeng Yin, Lingxiao Yang, Jisu Yim, Kaiyi Guo, Yuxuan Miao, Daniel Vena, Pei Zhang, Yiyue Luo, Junyi Zhu",
        venue: "ACM IMWUT 2026 (To Appear)",
        thumbnail: "imwut26_SleepVibe.jpg",
        links: {
            DOI: "https://dl.acm.org/doi/10.1145/3857933",
            PDF: "/pdfs/2027-IMWUT-SleepVibe.pdf",
        },
    },
    {
        title: "Bifur-circuits: Interactive and Modular Metamaterial Building Blocks Via Bifurcated Geometries",
        authors: "Marwa AlAlawi, Regina Zheng, Abdullah Negm, Jiaji Li, Emma Li, Yasuaki Kakehi, Yoshihiro Kawahara, Junyi Zhu, Ticha Sethapakdi*, Stefanie Mueller*. (*co-last authors)",
        venue: "In Proceedings of ACM UIST 2026",
        thumbnail: "uist26_bifur_circuits.png",
        links: {
            PDF: "/pdfs/2026-UIST-Bifur-circuits.pdf",
        },
    },
    {
        title: "WeeCare: Towards Handheld Bladder Fullness Sensing with a Conformable Pad",
        authors: "Zhikai Qin, Siqi Zhang, Shuyi Zeng, Xiyuxing Zhang, Junyi Zhu, Justin Chan",
        venue: "In Proceedings of ACM ISWC 2026",
        thumbnail: "iswc26_weecare.png",
        links: {
            PDF: "/pdfs/2026-ISWC-WeeCare.pdf",
        },
    },
    {
        title: "MoXaRt: Audio-Visual Object-Guided Sound Interaction for XR",
        authors: "Tianyu Xu, Sieun Kim, Qianhui Zheng, Ruoyu Xu, Tejasvi Ravi, Anuva Kulkarni, Katrina Passarella-Ward, Junyi Zhu*, Adarsh Kowdle*. (*co-last authors)",
        venue: "In Proceedings of ACM CHI 2026",
        thumbnail: "chi26_moxart.png",
        links: {
            // PDF: "/pdfs/chi26_moxart.pdf",
            PDF: "https://dl.acm.org/doi/pdf/10.1145/3772318.3791929",
        }
    },
    {
        title: "RealTwin: Concept Graph Representation and Grounding Framework for Reality-Preserving Digital Twin Reconstruction",
        authors: "Zisu Li, Ruohao Li, Jiawei Li, Chao Liu, Junyi Zhu, Daniela Rus, Chen Liang, Mingming Fan",
        venue: "In Proceedings of ACM CHI 2026",
        thumbnail: "chi26_realtwin.png",
        links: {
            // PDF(small): "/pdfs/chi26_realtwin.pdf",
            PDF: "https://dl.acm.org/doi/pdf/10.1145/3772318.3790590",
        }
    },
    {
        title: "WiReSens Toolkit: An Open-source Platform towards Accessible Wireless Tactile Sensing",
        authors: "Devin Murphy, Junyi Zhu, Akshay Gadre, Antonio Torralba, Paul Pu Liang, Wojciech Matusik, Yiyue Luo",
        venue: "In Proceedings of ACM TEI 2026",
        thumbnail: "tei26_wiresens.png",
        links: {
            DOI: "https://doi.org/10.1145/3731459.3773323",
            PDF: "/pdfs/2026-TEI-WiReSens-Toolkit.pdf",
        },
    },
    {
        title: "BandEI: A Flexible Electrical Impedance Sensing Bandage for Deep Muscles and Tendons",
        authors: "Hongrui Wu*, Feier Long*, Hongyu Mao, JaeYoung Moon, Junyi Zhu†, Yiyue Luo†.   (†co-last authors)",
        venue: "In Proceedings of ACM UIST 2025",
        thumbnail: "uist25_band_ei.avif",
        links: {
            DOI: "https://dl.acm.org/doi/10.1145/3746059.3747732",
            PDF: "https://dl.acm.org/doi/pdf/10.1145/3746059.3747732",
            Video: "https://www.youtube.com/watch?v=_t8qtq1SrtE",
        },
    },
    {
        title: "Meta-antenna: Mechanically Frequency Reconfigurable Metamaterial Antennas",
        authors: "Marwa AlAlawi, Regina Zheng, SooYeon Ahn, Katherine Arianna Yan, Ticha Sethapakdi, Junyi Zhu*, Stefanie Mueller*. (*co-last authors)",
        venue: "In Proceedings of ACM UIST 2025",
        thumbnail: "uist25_meta_antenna.avif",
        links: {
            DOI: "https://dl.acm.org/doi/full/10.1145/3746059.3747760",
            PDF: "https://dl.acm.org/doi/pdf/10.1145/3746059.3747760",
            Video: "https://www.youtube.com/watch?v=D2wAeY43t50",
        },
    },
    {
        title: "EI-Lite: Electrical Impedance Sensing for Micro-gesture Recognition and Pinch Force Estimation",
        authors: "Junyi Zhu, Tianyu Xu, Jiayu Wang, Emily Guan, JaeYoung Moon, Stiven Morvan, D Shin, Andrea Colaço, Stefanie Mueller, Karan Ahuja, Yiyue Luo, Ishan Chatterjee. ",
        venue: "In Proceedings of ACM UIST 2025",
        thumbnail: "uist25_EILite.avif",
        links: {
            DOI: "https://dl.acm.org/doi/10.1145/3746059.3747671",
            PDF: "https://dl.acm.org/doi/pdf/10.1145/3746059.3747671",
            Video: "https://www.youtube.com/watch?v=LQGgo-Q6sMo",
        },
    },
    {
        title: "PortaChrome: A Portable Contact Light Source for Integrated Re-Programmable Multi-Color Textures",
        authors: "Yunyi Zhu, Cedric Honnet, Yixiao Kang, Junyi Zhu, Angelina J Zheng, Kyle Heinz, Grace Tang, Luca Musk, Michael Wessely and Stefanie Mueller.",
        venue: "In Proceedings of ACM UIST 2024",
        thumbnail: "uist24_portachrome.png",
        links: {
            DOI: "https://dl.acm.org/doi/10.1145/3654777.3676458",
            PDF: "https://groups.csail.mit.edu/hcie/files/research-projects/portachrome/2024-uist-portachrome-paper.pdf",
            Video: "https://www.youtube.com/watch?v=JjfruwqQeo4"
        },
    },
    {
        title: "Liquids Identification and Manipulation via Digitally Fabricated Impedance Sensors",
        authors: "Junyi Zhu*, Young Joong Lee*, Yiyue Luo*, Tianyu Xu, Chao Liu, Daniela Rus, Stefanie Mueller and Wojciech Matusik.",
        venue: "In Proceedings of IEEE ICRA 2024",
        thumbnail: "icra24_liquids_ident.png",
        links: {
            DOI: "https://ieeexplore.ieee.org/document/10610518",
            PDF: "https://ieeexplore.ieee.org/stamp/stamp.jsp?tp=&arnumber=10610518"
        },
    },
    {
        title: "EITPose: Wearable and Practical Electrical Impedance Tomography for Continuous Hand Pose Estimation",
        authors: "Alexander Kyu*, Hongyu Mao*, Junyi Zhu, Mayank Goel and Karan Ahuja.",
        venue: "In Proceedings of ACM CHI 2024",
        thumbnail: "chi24_eitpose.png",
        links: {
            DOI: "https://dl.acm.org/doi/10.1145/3613904.3642663",
            PDF: "https://dl.acm.org/doi/pdf/10.1145/3613904.3642663",
            Video: "https://www.youtube.com/watch?v=eS0ToK7g0wY",
            Talk: "https://www.youtube.com/watch?v=n4F9Gftmqtc",
        },
    },
    {
        title: "MagKnitic: Machine-knitted Passive and Interactive Haptic Textiles with Integrated Binary Sensing",
        authors: "Yiyue Luo, Junyi Zhu, Kui Wu, Cedric Honnet, Stefanie Mueller and Wojciech Matusik.",
        venue: "In Proceedings of ACM UIST 2023",
        thumbnail: "uist23_magknitic.png",
        links: {
            DOI: "https://dl.acm.org/doi/10.1145/3586183.3606765",
            PDF: "https://dl.acm.org/doi/pdf/10.1145/3586183.3606765",
            Video: "https://www.youtube.com/watch?v=qe95Ix-v8WU",
        },
    },
    {
        title: "FlexBoard: A Flexible Breadboard for Interaction Prototyping on Curved and Deformable Surfaces ",
        authors: "Donghyeon Ko, Yoonji Kim, Junyi Zhu, Michael Wessely and Stefanie Mueller.",
        venue: "In Proceedings of ACM CHI 2023",
        thumbnail: "chi23_flexboard.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3544548.3580748",
        PDF: "https://drive.google.com/file/d/16lhQT0wjHAJmK96oJFLMxbLYM39DJJh9/view",
        Video: "https://www.youtube.com/watch?v=_ZC81B9k-oM",
        Project: "https://hcie.csail.mit.edu/research/flexboard/flexboard.html",
        },
    },
    {
        title: "MechSense: A Design and Fabrication Pipeline for Integrating Rotary Encoders into 3D Printed Mechanisms",
        authors: "Marwa AlAlawi, Noah Pacik-Nelson, Junyi Zhu, Ben Greenspan, Andrew Doan, Brandon M Wong, Benjamin Owen-Block, Shanti Mickens, Wilhelm Schoeman, Michael Wessely, Andreea Danielescu and Stefanie Mueller.",
        venue: "In Proceedings of ACM CHI 2023",
        thumbnail: "chi23_mechsense.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3544548.3581361",
        PDF: "https://drive.google.com/file/d/1l6zgHU7qj5kwIEyuWcizb065JyyCHtxm/view",
        Video: "https://www.youtube.com/watch?v=V3LmRjB-e3s",
        Project: "https://hcie.csail.mit.edu/research/MechSense/MechSense.html",
        },
    },
    {
        title: "MuscleRehab: Improving Unsupervised Physical Rehabilitation by Monitoring and Visualizing Muscle Engagement",
        authors: "Junyi Zhu, Yuxuan Lei, Aashini Shah, Gila R. Schein, Hamid Ghaednia, Joseph H. Schwab, Casper Harteveld and Stefanie Mueller",
        venue: "In Proceedings of ACM UIST 2022",
        thumbnail: "uist22_musclerehab.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3526113.3545705",
        PDF: "https://groups.csail.mit.edu/hcie/files/research-projects/musclerehab/2022-UIST-musclerehab-paper.pdf",
        Video: "https://www.youtube.com/watch?v=6Xv6jkll_Ro",
        Project: "https://hcie.csail.mit.edu/research/musclerehab/musclerehab.html",
        },
    },
    {
        title: "SensorViz: Visualizing Sensor Data Across Different Stages of Prototyping Interactive Objects",
        authors: "Yoonji Kim, Junyi Zhu, Mihir Trivedi, Dishita G. Turakhia, Ngai Hang Wu, Donghyeon Ko, Michael Wessely, Stefanie Mueller.",
        venue: "In Proceedings of ACM DIS 2022",
        thumbnail: "dis22_sensorviz.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3532106.3533481",
        PDF: "https://hcie.csail.mit.edu/research/sensorviz/pdf/2022-DIS-sensorviz-paper.pdf",
        Video: "https://www.youtube.com/watch?v=masM94EQsEQ",
        Project: "https://hcie.csail.mit.edu/research/sensorviz/sensorviz.html",
        },
    },
    {
        title: "EIT-kit: An Electrical Impedance Tomography Toolkit for Health and Motion Sensing",
        authors: "Junyi Zhu, Jackson C. Snowden, Joshua Verdejo, Emily Chen, Paul Zhang, Hamid Ghaednia, Joseph H. Schwab, Stefanie Mueller.",
        venue: "In Proceedings of ACM UIST 2021",
        thumbnail: "uist21_eitkit.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3472749.3474758",
        PDF: "https://groups.csail.mit.edu/hcie/files/research-projects/eit-kit/2021-UIST-eit-kit-paper.pdf",
        Video: "https://www.youtube.com/watch?v=aPgAYlj82fk",
        Talk: "https://www.youtube.com/watch?v=ILT1Ny4yzik",
        Project: "https://hcie.csail.mit.edu/research/eit-kit/eit-kit.html",
        },
    },
    {
        title: "MorphSensor: A 3D Electronic Design Tool for Reforming Sensor Modules",
        authors: "Junyi Zhu, Yunyi Zhu, Jiaming Cui, Leon Cheng, Jackson C Snowden, Mark Chounlakone, Michael Wessely, Stefanie Mueller.",
        venue: "In Proceedings of ACM UIST 2020",
        thumbnail: "uist20_morphsensor.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3379337.3415898",
        PDF: "https://groups.csail.mit.edu/hcie/files/research-projects/morphsensor/2020-UIST-morphsensor-paper.pdf",
        Video: "https://www.youtube.com/watch?v=O97eqZzTQVc",
        Talk: "https://www.youtube.com/watch?v=O97eqZzTQVc",
        Project: "https://hcie.csail.mit.edu/research/morphsensor/morphsensor.html",
        },
    },
    {
        title: "CurveBoards: Integrating Breadboards into Physical Objects to Prototype Function in the Context of Form",
        authors: "Junyi Zhu, Yunyi Zhu, Jiaming Cui, Leon Cheng, Jackson C Snowden, Mark Chounlakone, Michael Wessely, Stefanie Mueller.",
        venue: "In Proceedings of ACM CHI 2020",
        thumbnail: "chi20_curveboards.png",
        links: {
        DOI: "https://dl.acm.org/doi/abs/10.1145/3313831.3376617",
        PDF: "https://groups.csail.mit.edu/hcie/files/research-projects/curveboard/2020-CHI-curveboard-paper.pdf",
        Video: "https://www.youtube.com/watch?v=erV9JR0rjGs",
        Project: "https://hcie.csail.mit.edu/research/curveboard/curveboard.html",
        },
    },
    {
        title: "Sequential Support: 3D Printing Dissolvable Support Material for Time-Dependent Mechanisms",
        authors: "Martin Nisser, Junyi Zhu, Tianye Chen, Katarina Bulovic, Parinya Punpongsanon, Stefanie Mueller.",
        venue: "In Proceedings of ACM TEI 2019",
        thumbnail: "tei19_sequentialsupport.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3294109.3295630",
        PDF: "https://groups.csail.mit.edu/hcie/files/research-projects/sequential-support/2019-TEI-SequentialSupport-paper.pdf",
        Video: "https://www.youtube.com/watch?v=T-22KOGFLoQ",
        Project: "https://hcie.csail.mit.edu/research/sequential-support/sequential-support.html",
        },
    },
    {
        title: "Seismo: Blood Pressure Monitoring using Built-in Smartphone Accelerometer and Camera",
        authors: "Edward Wang, Junyi Zhu, Mohit Jain, Tien-Jui Lee, Elliot Saba, Lama Nachman, Shwetak N. Patel.",
        venue: "In Proceedings of ACM CHI 2018",
        thumbnail: "chi18_seismo.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3173574.3173999",
        PDF: "https://www.junyizhu.com/_files/ugd/1ca822_329abad0d6c642fb8c785b08cbf5fedd.pdf",
        Video: "https://www.youtube.com/watch?v=Xd6hSQYHVCc",
        },
        highlight: "Best Paper Nominee",
    },
    {
        title: "Noninvasive hemoglobin measurement using unmodified smartphone camera and white flash",
        authors: "Edward Wang, William Li, Junyi Zhu, Rajneil Rana, Shwetak N. Patel.",
        venue: "In Proceedings of IEEE EMBC 2017",
        thumbnail: "embc17_noninvasive.png",
        links: {
        DOI: "https://ieeexplore.ieee.org/document/8037323/",
        PDF: "https://www.junyizhu.com/_files/ugd/1ca822_7e2bd3c1f8964d9a8f5fbda4e22f9144.pdf",
        },
    },
    {
        title: "HemaApp IR: noninvasive hemoglobin measurement using unmodified smartphone cameras and built-in LEDs",
        authors: "Edward Wang, Junyi Zhu, William Li, Rajneil Rana, Shwetak N. Patel.",
        venue: "In Proceedings of ACM UbiComp/ISWC 2017",
        thumbnail: "ubicomp17_hemaapp.png",
        links: {
        DOI: "https://dl.acm.org/doi/10.1145/3123024.3123180",
        PDF: "https://www.junyizhu.com/_files/ugd/1ca822_349d8c78d54a469bad418016e54d2a0b.pdf",
        },
    },
];
const posters = [
    {
        title: "CallEEG: Towards Cognitive Engagement-Aware Video-Mediated Communication for Copresence",
        authors: "Sieun Kim, Zhiyu Jia, Felix Lu, Yiyue Luo, Junyi Zhu",
        venue: "In Proceedings of ACM UIST Adjunct 2026 · Poster",
        thumbnail: "uist26_calleeg.png",
        links: {
            PDF: "/pdfs/uistadjunct26-72.pdf",
        },
    },
    {
        title: "Interactive Demonstration of Active Bed-Frame Vibration Sensing for Respiratory Airflow Monitoring",
        authors: "Jiale Zhang, Shufeng Yin, Lingxiao Yang, Daniel Vena, Yiyue Luo, Pei Zhang, Junyi Zhu",
        venue: "In Proceedings of ACM UIST Adjunct 2026 · Demo",
        thumbnail: "uist26_airflow_demo.png",
        links: {
            PDF: "/pdfs/uistadjunct26-197.pdf",
        },
    },
];

export { posters };
export default publications;
