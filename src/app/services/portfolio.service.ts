import { Injectable } from '@angular/core';

export interface Assignment {
  id: number;
  title: string;
  description: string;
  date: string;
  grade: string;
  tech: string[];
  learnings?: string[];
  details?: AssignmentDetail[];
  reference: string;
  image?: string;
}

export interface AssignmentDetail {
  title: string;
  description: string;
  image?: string;
  references?: string[];
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  date: string;
  icon: string;
}

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl?: string;
  codeUrl?: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level?: number;
  icon?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private assignments: Assignment[] = [
    {
      id: 1,
      title: 'Evolution of AI: From Early Symbolic Systems to Generative and Agentic AI',
      description: 'The evolution of AI reflects a progression from symbolic reasoning and handcrafted rules to machine learning, deep learning, and now generative and agentic AI.',
      date: 'Artifact 1',
      grade: '',
      tech: ['', '', ''],
      learnings: [
        'Artificial Intelligence (AI) refers to the development of computer systems capable of performing tasks that normally require human intelligence, such as reasoning, learning, problem solving, language understanding, and decision-making. The evolution of AI has not been linear; rather, it has progressed through multiple phases marked by optimism, setbacks, and technological breakthroughs. From early rule-based systems in the 1950s to today’s generative and agentic AI systems, the field has continuously expanded in both capability and real-world impact. Understanding this evolution is important because it shows how AI moved from handcrafted logic to data-driven learning and now toward systems capable of autonomous action. <br><br> The foundations of AI were laid in the 1950s. In 1950, Alan Turing published Computing Machinery and Intelligence and proposed the Turing Test, which became a landmark concept for evaluating machine intelligence. In 1956, the Dartmouth Conference, organized by John McCarthy and other researchers, formally established AI as a field of study. Early AI systems were primarily symbolic and rule-based, meaning they relied on human-defined logic and explicit instructions. Programs such as Logic Theorist demonstrated that machines could solve problems using symbolic reasoning, but these systems were limited to narrow and highly controlled tasks. <br><br>During the 1960s and 1970s, AI research expanded into natural language processing, robotics, and knowledge-based systems. One early example was ELIZA (1966), a chatbot created by Joseph Weizenbaum that simulated conversation using pattern matching. Another milestone was the Perceptron, introduced by Frank Rosenblatt, which suggested that machines could learn simple patterns from data. However, AI systems of this period struggled with limited computing power, insufficient data, and unrealistic expectations. These issues contributed to the first AI Winter in the 1970s, when funding and enthusiasm declined. AI recovered in the 1980s with expert systems, which captured human expertise in the form of rules for tasks such as diagnosis and decision support. Although commercially useful, expert systems were expensive to maintain and difficult to scale.<br><br>The late 1980s and 1990s marked a transition from rule-based AI to machine learning, where systems learned from data instead of relying only on manually written rules. A major milestone was the revival of neural networks through backpropagation, popularized by Geoffrey Hinton, David Rumelhart, and Ronald Williams in 1986. At the same time, statistical techniques such as decision trees, Bayesian models, and support vector machines became widely used. A landmark public achievement occurred in 1997, when IBM’s Deep Blue defeated world chess champion Garry Kasparov, showing the growing strength of AI in specialized domains.<br><br>The modern AI revolution began in the 2010s with the rise of deep learning, driven by large datasets, improved algorithms, and powerful GPUs supported by cloud computing. In 2012, AlexNet dramatically improved image recognition performance and demonstrated the power of deep neural networks. This success accelerated progress in speech recognition, computer vision, and natural language processing. In 2016, AlphaGo defeated Lee Sedol, combining deep learning and reinforcement learning in a historic achievement. The next major breakthrough came in 2017 with the Transformer architecture, which became the foundation for modern large language models. This led to Generative AI, where systems such as GPT can create text, code, and images. More recently, AI has begun moving toward Agentic AI, in which systems can plan tasks, use tools, access information, and perform multi-step actions autonomously.<br><br>The evolution of AI reflects a progression from symbolic reasoning and handcrafted rules to machine learning, deep learning, and now generative and agentic AI. Each stage has expanded the scope of what machines can do, from solving predefined logical problems to generating content and performing complex tasks with increasing autonomy. As AI continues to evolve, its impact on business, education, healthcare, software engineering, and society will likely grow even further. Understanding its historical development helps explain both its current capabilities and its future direction.<br><br><button class="btn btn-primary btn-lg mt-4" onclick="window.open(\'https://brightspace.indwes.edu/d2l/le/307215/discussions/posts/20430716/ViewAttachment?fileId=36327336\', \'_blank\')">AI Timeline</button>'      
      ],
      details: [
        /*{
          title: 'Title',
          description: 'The Evolution of Artificial Intelligence: From Foundations to Generative and Agentic AI',          
          image: '',
          references: []
        }, */      
        {
          title: 'Introduction',
          description: 'A visual timeline highlighting the major milestones in AI and ML from the 1950s to recent advancements. Learning about the evolution of AI is fundamental for anyone starting in this field. This timeline presents how Artificial Intelligence has developed from early symbolic and rule-based systems into machine learning, deep learning, generative AI, and agentic AI.',           
          image: '',
          references: []
        },
        {
          title: 'Objective',
          description: 'The objective is to explain the historical evolution of artificial intelligence and highlight the major technological milestones that have shaped its development. This artifact demonstrates how AI progressed from handcrafted rules and symbolic reasoning to data-driven machine learning, deep learning, generative AI, and increasingly autonomous agentic AI systems.',
          image: '',
          references: []
        },
        {
          title: 'Process',
          description: 'This artifact uses a chronological and milestone-based approach to explain AI\'s evolution. It begins with foundational developments such as Alan Turing\'s work in 1950 and the 1956 Dartmouth Conference. It then discusses symbolic AI, expert systems, machine learning, neural networks, deep learning, transformers, generative AI, and agentic AI. A timeline reinforces the discussion by connecting important years with key people, companies, milestones, and their significance.',
          image: '',
          references: []
        },
        {
          title: 'Tools',
          description: 'Scholar Papers, Canva, AI Assistants (ChatGPT, Gemini, Claude).',
          image: '',
          references: []
        },
        {
          title: 'Value Proposition',
          description: `
            <ul>
              <li>Provides historical context for understanding AI's rapid development</li>
              <li>Explains how AI capabilities expanded from narrow problem-solving to content generation and autonomous task execution</li>
              <li>Helps professionals understand current generative and agentic AI</li>
			  <li>Connects AI development with its growing influence on business, education, healthcare, software engineering, and society</li>
			  <li>Helps organizations and professionals prepare for the future direction of AI</li>
            </ul>
			    `,          
          image: '',
          references: []
        },
        {
          title: 'Relevance',
          description: 'The topic is highly relevant because AI is rapidly becoming an important part of modern organizations and professional work. Understanding the transition from traditional AI to generative and agentic AI helps professionals better prepare for technological change. The artifact\'s discussion of agentic AI is particularly relevant because these systems can plan tasks, use tools, access information, and perform multi-step actions with increasing autonomy.',
          image: '',
          references: []
        },
        {
          title: 'Key Takeaways',
          description: `
            <ul>
              <li>AI has evolved continuously – from handcrafted rules to systems capable of learning and autonomous action</li>
              <li>Machine learning changed AI by shifting systems from manually programmed rules toward learning from data</li>
              <li>Deep learning accelerated AI progress, particularly in computer vision, speech recognition, and natural language processing</li>
			         <li>Transformers enabled modern generative AI and became foundational to today's large language models</li>
			           <li>Agentic AI represents a shift toward autonomy, with systems capable of planning, using tools, accessing information, and performing multi-step tasks</li>
			           <li>AI's impact extends beyond technology, affecting business, education, healthcare, software engineering, and society</li>
            </ul>
			    `,          
          image: '',
          references: []
        },        
        {
          title: 'References',
          description: `
            <ul>
              <li>Bhat , A. K. (2025, March 11). The Evolution of AI: From Foundations to Future Prospects. Retrieved from IEEE Computer Society: https://www.computer.org/publications/tech-news/research/evolution-of-ai</li>
              <li>Putchuon. (2024, May 30). The Entire History of Artificial Intelligence (Last 100 Years). Retrieved from YouTube: https://www.youtube.com/watch?v=mSd9nmPM7Vg</li>
              <li>Roser, M. (2022, December 6). The brief history of artificial intelligence: the world has changed fast-what might be next? Retrieved from Our World in Data: https://ourworldindata.org/brief-history-of-ai</li>
            </ul>
			    `,
          image: '',
          references: [
            `
            <a href="assets/document/assignments/CaseStudy/Netflix.pdf" class="img-fluid rounded my-2" target="_blank">Case Study</a><br>
            <!-- <a href="https://brightspace.indwes.edu/d2l/le/307215/discussions/threads/7005985/View" target="_blank">Discussion Thread</a></br> -->
            <a href="https://brightspace.indwes.edu/d2l/le/307215/discussions/posts/20430716/ViewAttachment?fileId=36327336" target="_blank">AI Timeline</a>
            </br>
            <a href="assets/document/assignments/artifact1/AI_Timeline.pdf" class="img-fluid rounded my-2" target="_blank">AI Timeline New</a><br>
            `
          ]
        }
      ],
      reference: `
        <br><br><img src="assets/img/assignments/AI_Evolution.jpg" alt="AI_Evolution" class="img-fluid rounded my-2">       
        <br><br><img src="assets/img/assignments/AI_Timeline.png" alt="Assignment Preview" class="img-fluid rounded my-2">
      `
          },
    {
      id: 2,
      title: 'Machine Learning Vs Deep Learning',
      description: 'A comparative analysis of Artificial Intelligence, Machine Learning, and Deep Learning on learning approaches, data requirements, feature extraction, and appropriate use cases',
      date: 'Artifact 2',
      grade: '',
      tech: ['', '', ''],
      learnings: [
        'Artificial intelligence, is a field of computer science that aims to make machines that can perform tasks that require human intelligence. Machine learning is a subset of AI focusing on creating statistical models and algorithms that let computers learn from data. Deep learning is a subset of ML inspired by the human brain’s structure and function. It focuses on using artificial neural networks to model and solve complex tasks'      
      ],
      details: [
        /*{
          title: 'Title',
          description: 'Machine Learning Vs Deep Learning',
          image: '',
          references: []
        }, */
        {
          title: 'Introduction',
          description: 'This artifact explains the comparative analysis among AI, ML, and DL. It is critical to identify the correct modelling approach in real world AI systems. This artifact explain why each method is suitable or unsuitable for the problem. The comparison focuses on learning approaches, data requirements, feature extraction, and appropriate use cases.',          
          image: '',
          references: []
        },
        {
          title: 'Objective',
          description: 'The objective is to explain the relationship and differences between Artificial Intelligence (AI), Machine Learning (ML), and Deep Learning (DL) and demonstrate how each technology is suited to different types of problems. The artifact uses email spam detection as an example of a practical machine learning application and self-driving car object detection as an example of deep learning. It also explains why traditional ML may be more appropriate for structured problems, while DL is better suited to complex, unstructured data such as images and video.',
          image: '',
          references: []
        },
        {
          title: 'Process',
          description: 'Compare AI, ML, and DL based on learning approach, data dependency, feature extraction, data requirements, and use cases; then explain how ML classifies spam emails and how DL processes complex visual information for self-driving cars.',
          image: '',
          references: []
        },
        {
          title: 'Tools',
          description: 'Microsoft Word, Course Materials, ChatGPT, Gemini.',
          image: '',
          references: []
        },
        {
          title: 'Value Proposition',
          description: 'The key value proposition is matching the right AI technology to the right problem. Machine learning can provide efficient, interpretable, and relatively cost-effective solutions for structured tasks such as spam detection. Deep learning delivers strong performance for complex, high-dimensional, unstructured data such as images and video, making it valuable for applications such as autonomous vehicles. The artifact emphasizes that using deep learning for a simple problem can be unnecessary and computationally expensive, while traditional ML may struggle with complex visual environments.',
          image: '',
          references: []
        },
        {
          title: 'Relevance',
          description: 'This topic is highly relevant because AI technologies are becoming integral to modern business and society. Understanding the differences between AI, ML, and DL helps professionals select appropriate solutions for real-world problems rather than applying advanced techniques unnecessarily. The examples of spam detection and self-driving vehicles illustrate how different AI methods address different types of challenges based on data complexity, computational requirements, and desired outcomes. This knowledge is valuable across industries such as cybersecurity, healthcare, finance, manufacturing, and transportation.',
          image: '',
          references: []
        },
        {
          title: 'Key Takeaways',
          description: `
            <ul>
              <li>AI is the broadest concept, encompassing systems designed to perform tasks requiring human-like intelligence</li>
              <li>ML learns from data and is effective for prediction and classification</li>
              <li>DL uses deep neural networks and is particularly effective for complex, unstructured data such as images and video</li>
			  <li>ML is appropriate for spam detection because email characteristics can be converted into measurable features and models can remain relatively interpretable</li>
			  <li>DL is appropriate for autonomous vehicles because it can automatically learn complex visual patterns from large volumes of images and videos</li>
			  <li>More advanced technology is not always better; the technology should match the problem and available data</li>
            </ul>
			    `,          
          image: '',
          references: []
        },
        {
          title: 'References',
          description: `
            <ul>
              <li>Artificial intelligence vs Machine Learning vs Deep Learning. (2025, September 12). Retrieved from Geeks for Geeks: https://www.geeksforgeeks.org/artificial-intelligence/artificial-intelligence-vs-machine-learning-vs-deep-learning/</li>
              <li>IBM Data and AI Team. (n.d.). AI vs. machine learning vs. deep learning vs. neural networks: What’s the difference? Retrieved from IBM: https://www.ibm.com/think/topics/ai-vs-machine-learning-vs-deep-learning-vs-neural-networks</li>
            </ul>
			    `,
          image: '',
          references: [
            `<a href="assets/document/assignments/artifact2/2.3.pdf" target="_blank">View Document</a><br>
             <a href="assets/document/assignments/CaseStudy/CocoRobotics.pdf" class="img-fluid rounded my-2" target="_blank">Case Study</a><br>
            `
          ]
        }
      ],
      reference: `       
        <img src="assets/img/assignments/AI-ML-DL.png" alt="Assignment Preview" class="img-fluid rounded my-2">
      `     
    },
    {
      id: 3,
      title: 'Adapting to Challenges',
      description: 'Successful AI transformation depends on both technological capability and human-centered leadership',
      date: 'Artifact 3',
      grade: '',
      tech: ['', '', ''],
      learnings: [],
      details: [
        /*{
          title: 'Title',
          description: 'Adapting to Challenges',
          image: '',
          references: []
        },*/     
                {
          title: 'Introduction',
          description: 'This artifact highlights a common leadership challenge: helping employees accept AI and new technologies when they may feel uncertain, resistant, or concerned about their jobs. Building trust and maintaining motivation therefore become important leadership responsibilities.',          image: '',
          references: []
        },
   
        {
          title: 'Objective',
          description: 'To reflect on how leaders can use faith, wisdom, communication, and courage to manage resistance and make difficult decisions during AI and technology adoption.',          
          image: '',
          references: []
        },
        {
          title: 'Process',
          description: 'An effective leadership approach to AI-driven change begins with recognizing that employees may feel uncertain or fear that new technologies could affect their roles. Leaders can navigate these challenges by seeking God\'s wisdom through prayer, Scripture, and trusted counsel while listening carefully to employees\' concerns. Clearly communicating the purpose and benefits of change helps build trust and reduce resistance. Providing training, encouragement, and ongoing support enables teams to adapt with confidence. Before making major decisions, leaders should thoughtfully evaluate risks, develop a strategic plan, and build stakeholder support. Acting with courage, humility, and faith strengthens teamwork and promotes successful organizational transformation.',
          image: '',
          references: []
        },
        {
          title: 'Tools',
          description: 'Microsoft Word, Course Materials.',
          image: '',
          references: []
        },
		    {
          title: 'Value Proposition',
          description: 'This artifact demonstrates that successful AI adoption depends not only on technology but also on leadership. Leaders who seek wisdom, communicate openly, address concerns with empathy, and prepare employees through training can reduce resistance and build trust. Combining faith-based leadership with thoughtful change management creates an environment where innovation, teamwork, and organizational growth can flourish while maintaining integrity and compassion.',
          image: '',
          references: []
        },
		    {
          title: 'Relevance',
          description: 'This reflection is highly relevant to modern organizations implementing AI and digital transformation. New technologies often create uncertainty among employees regarding changing responsibilities and job security. The artifact shows that effective leadership requires balancing technological advancement with empathy, transparent communication, workforce development, and ethical decision-making. It also illustrates how biblical leadership principles can guide leaders through periods of uncertainty and organizational change.',
          image: '',
          references: []
        },		
        {
          title: 'Key Takeaways',
          description: `
            <ul>
              <li>AI transformation requires effective human leadership, not just technical implementation</li>
              <li>Leaders should listen to employee concerns before implementing major changes</li>
              <li>Clear communication can reduce fear and resistance</li>
			  <li>Training and encouragement help employees adapt to new technologies</li>
			  <li>Difficult decisions require courage combined with thoughtful planning</li>
			  <li>Faith can provide leaders with confidence and humility during uncertain situations</li>
			  <li>Leaders should balance organizational goals with employee well-being and trust</li>
			  <li>Continuous learning is important as AI-driven transformation evolves</li>
            </ul>
			    `,          
          image: '',
          references: []
        },
        {
          title: 'References',
          description: `
            <ul>
              <li>Chan, N. (2021, September 21). 5 people in the Bible who got through tough times (and how!). Retrieved from Thirst: https://thirst.sg/5-people-in-the-bible-who-got-through-tough-times-and-how</li>
              <li>Horikoshi, K. (2023). The positive psychology of challenge: Towards interdisciplinary studies of activities and processes involving challenges. Front Psychol, 13. doi:10.3389/fpsyg.2022.1090069</li>
            </ul>
			    `,
          image: '',
          references: [
            `<a href="assets/document/assignments/artifact3/3.1.pdf" target="_blank">View Artifact</a>`
          ]
        }
      ],
      reference: ``     
    },
    {
      id: 4,
      title: 'Navigating Human Bias as a Business Analyst',
      description: 'Business Analyst - an objective bridge between people, processes, data, and organizational strategy',
      date: 'Artifact 4',
      grade: '',
      tech: ['', '', ''],
      learnings: [],
      details: [
        /*{
          title: 'Title',
          description: 'Navigating Human Bias as a Business Analyst',
          image: '',
          references: []
        },*/
        {
          title: 'Introduction',
          description: `
          <p>Business requirements are not always completely objective. They can be influenced by confirmation bias, departmental silos, political incentives, and the preferences of influential stakeholders.</p>
			    <p>This artifact positions the Business Analyst as a bridge between organizational vision and operational reality. The analyst\'s responsibility is to question assumptions, include diverse operational perspectives, and use reliable data to ensure that transformation produces genuine business value rather than simply automating inefficient processes.</p>
          `,
          image: '',
          references: []
        },
        {
          title: 'Objective',
          description: 'To ensure business decisions and transformation efforts are based on objective data, genuine user needs, diverse stakeholder perspectives, and sustainable business value.',
          image: '',
          references: []
        },
        {
          title: 'Process',
          description: 'The process begins by gathering requirements from stakeholders across all organizational levels to ensure diverse perspectives are considered. Anonymous surveys, structured interviews, and blind prioritization help minimize the influence of hierarchy and personal bias. Business processes and stakeholder claims are then validated through objective data analysis, direct observation, and process auditing. Root causes are identified using techniques such as the 5 Whys and fishbone diagrams to address underlying issues rather than symptoms. Finally, decision-makers are presented with transparent, data-backed alternatives that outline benefits, risks, and trade-offs, enabling objective, value-driven decisions that prioritize genuine business and user needs.',
          image: '',
          references: []
        },
        {
          title: 'Tools',
          description: 'Microsoft Word, Course Materials, ChatGPT, Claude.',
          image: '',
          references: []
        },
		    {
          title: 'Value Proposition',
          description: 'To reduce cognitive and organizational bias, improve decision quality, strengthen stakeholder inclusion, and prevent organizations from automating inefficient processes. This is particularly important in digital transformation and AI projects. Automating an inefficient process does not necessarily make the organization more efficient. A Business Analyst should first determine whether the underlying process itself is effective before recommending automation.',          
          image: '',
          references: []
        },
		    {
          title: 'Relevance',
          description: 'Highly relevant to business analysts because requirements and business decisions can be influenced by confirmation bias, departmental silos, status differences, and political incentives. By using structured methods and data-driven validation, Business Analysts can act as objective bridges between organizational strategy and operational reality. This is particularly important during digital transformation, process improvement, and technology implementation projects, where biased requirements could lead to ineffective solutions or simply automate existing inefficiencies.',
          image: '',
          references: []
        },
        {
          title: 'Key Takeaways',
          description: `
            <ul>
              <li>Requirements are not always neutral</li>
              <li>The Business Analyst should challenge assumptions</li>
              <li>Data should complement stakeholder opinions</li>
			  <li>Diverse perspectives improve decision quality</li>
			  <li>Root-cause analysis prevents superficial solutions</li>
			  <li>Transparency strengthens decision-making</li>
			  <li>Don't automate inefficiency</li>
            </ul>
			    `,          
          image: '',
          references: []
        },
        {
          title: 'References',
          description: `Course Material,ChatGPT, Claude)`,
          image: '',
          references: [
            `
            <!--<a href="https://brightspace.indwes.edu/d2l/le/307215/discussions/threads/7064602/View" target="_blank">Discussion Thread</a>-->
            <br><a href="assets/document/assignments/artifact4/Artifact.pdf" target="_blank">View Artifact</a>
            `
          ]
        }        	
      ],
      reference: ``   
    },   
    {
      id: 5,
      title: 'Commercial Applications of AI',
      description: 'A Newsletter exploring real-world commercial AI applications in three industries: Retail, Finance, and Pharmaceutical, high lightening how AI companies and models\/products are transforming business processes and decision\-making',
      date: 'Artifact 5',
      grade: '',
      tech: ['', '', ''],
      learnings: [],
      details: [
      {
          title: 'Introduction',
          description: 'This artifact explores real-world commercial AI applications in three industries released over the past month in the form of a newsletter. The newsletter demonstrates how AI is moving beyond basic automation and becoming an active business partner capable of analyzing information, predicting future conditions, recommending actions, and supporting business decisions.',
          image: '',
          references: []
        },
        {
          title: 'Objective',
          description: 'To demonstrate how AI agents and AI-powered platforms are transforming commercial operations by converting large volumes of data into faster, predictive, and actionable business intelligence.',
          image: '',
          references: []
        },
        {
          title: 'Process',
          description: 'Researched recent commercial AI trends, identified key industry applications, and designed a newsletter for the findings',
          image: '',
          references: []
        },
        {
          title: 'Tools',
          description: 'Google Research, Microsoft Word, Canva, ChatGPT.',
          image: '',
          references: []
        },
        {
          title: 'Value Proposition',
          description: 'The Artifact focuses on current, real-world AI adoption rather than theoretical models, emphasizing business relevance. This Artifact in the form of newsletter shares real AI business success stories with proven results. It shows how AI changes business today in a professional, accessible manner',          
          image: '',
          references: []
        },
        {
          title: 'Relevance',
          description: `
		  <p>The Artifact is highly relevant because organizations across industries are increasingly using AI not merely for automation but for prediction, decision support, personalization, and proactive business management.</p>
		  <p>This is highly relevant for future AI and Business Analytics professionals because the emerging role involves working with AI systems, skills essential for these roles, and converting them into responsible business decisions.</p>
		  `,
          image: '',
          references: []
        },
        {
          title: 'Key Takeaways',
          description: `
            <ul>
              <li>AI is becoming proactive</li>
              <li>AI converts data into actionable intelligence</li>
              <li>AI can improve operational efficiency</li>
			  <li>Personalization is becoming increasingly important</li>
			  <li>Human expertise remains essential</li>
			  <li>AI enables predictive decision-making</li>
			  <li>Industry-specific AI is emerging</li>
            </ul>
			`,          
          image: '',
          references: []
        },
        {
          title: 'References',
          description: `
		  <ul>					
			<li>https://www.prnewswire.com/news-releases/doceree-launches-daily-command-the-first-commercial-operating-system-for-pharma-powered-by-semmelweis-302825330.html?utm_source=chatgpt.com</li>
			<li>https://www.cognizant.com/en_us/services/documents/agentic-ai-in-retail.pdf</li>
			<li>https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/?utm_source=chatgpt.com</li>
			`,
          image: '',
          references: [
            `<!--<a href="https://brightspace.indwes.edu/d2l/le/307215/discussions/threads/7064602/View" target="_blank">Discussion Thread</a>-->
            <a href="assets/document/assignments/artifact5/NewsLetter.pdf" target="_blank">Newsletter</a>

            `
          ]
        }  
      ],
	  reference: ``   
    },
    {
      id: 6,
      title: 'Strategic AI Adoption Through a Phased Enterprise-Wide Program',
      description: 'A Journal Entry to reflect on how AI tools are impacting the department and the broader company.',
      date: 'Artifact 6',
      grade: '',
      tech: ['', '', ''],
      learnings: [],
      details: [
      {
          title: 'Introduction',
          description: 'The artifact is about journal entry that helps to reflect on how AI tools are impacting the department and the organizational goals. As a CMO in the Sales and Marketing department of a Technology and Services company, the focus is on understanding how AI can support both departmental objectives and broader organizational goals.',
          image: '',
          references: []
        },
        {
          title: 'Objective',
          description: 'The objective is to determine how the Sales and Marketing department can adopt AI in a way that: Supports organizational goals, Improves marketing productivity and effectiveness, Creates new business value, Encourages collaboration across departments, Manages AI-related risks, Builds employee confidence and adoption, Maintains human oversight, Supports broader organizational transformation.',
          image: '',
          references: []
        },
        {
          title: 'Process',
          description: 'Successful AI implementation requires a phased strategy that balances value creation with risk assessment. Organizations must identify high-value opportunities, manage data and legal risks, and launch low-risk pilots. Establishing cross-functional governance, reskilling employees with human oversight, and measuring performance against key business outcomes ensures sustained, scalable growth.',
          image: '',
          references: []
        },
        {
          title: 'Tools',
          description: 'Google Research, Microsoft Word, University Reading Material, ChatGPT.',
          image: '',
          references: []
        },
        {
          title: 'Value Proposition',
          description: 'To increase productivity while enabling employees to focus on higher-value activities such as strategic planning, creativity, customer relationships, and revenue growth. A phased AI strategy can improve marketing effectiveness, strengthen customer engagement, identify new opportunities, and support revenue growth. It also helps the organization build responsible AI capabilities while managing risks. Overall, the artifact promotes innovation while maintaining appropriate control and oversight.',          
          image: '',
          references: []
        },
        {
          title: 'Relevance',
          description: `
		  <p>The artifact is relevant to marketing roles because AI directly affects Content creation, campaign development, customer analysis, personalization.</p>
		  <p> This is also relevant to sales roles as AI affects the Proposal development, customer insights, trend identification, sales support.<p>
		  <p>This is highly relevant for leadership roles in AI governance, employee adoption, cross-functional collaboration, risk management, and strategic decision-making.</p>
		  `,
          image: '',
          references: []
        },
        {
          title: 'Key Takeaways',
          description: `
            <ul>
              <li>Choose a phased approach</li>
              <li>AI should create value, not just automate tasks</li>
              <li>Start with high-value, low-risk use cases</li>
			  <li>Governance is essential</li>
			  <li>AI adoption requires collaboration</li>
			  <li>Employees need training</li>
			  <li>Measure business outcomes</li>
            </ul>
			`,          
          image: '',
          references: []
        },
        {
          title: 'Journal Entry',
          description: ``,
          image: '',
          references: [
            `<!--<a href="https://brightspace.indwes.edu/d2l/le/307215/discussions/threads/7064602/View" target="_blank">Discussion Thread</a>-->
            <a href="assets/document/assignments/artifact6/Artifact6.pdf" target="_blank">Journal Entry</a>

            `
          ]
        }  
      ],
	  reference: ``   
    },
	{
      id: 7,
      title: 'Strategic Leadership',
      description: 'Strategic decision that strengthens customer retention through AI model enhancement.',
      date: 'Artifact 7',
      grade: '',
      tech: ['', '', ''],
      learnings: [],
      details: [
      {
          title: 'Introduction',
          description: 'This artifact presents a strategic leadership decision made within the context of a Technology and Software Services company: prioritizing the enhancement of existing AI models to improve customer retention over developing new AI‑driven predictive analytics products. It serves as a demonstration of executive judgment, strategic alignment, and AI‑driven leadership capabilities expected of an aspiring Chief Marketing Officer (CMO).',
          image: '',
          references: []
        },
		{
          title: 'Description',
          description: 'This artifact captures a strategic decision that strengthens customer retention through AI model enhancement. It demonstrates executive-level judgment, ethical leadership, and technical fluency—key qualities for a CMO. By choosing a path that delivers measurable business value and reinforces customer trust, the aspiring CMO shows the ability to lead AI-enabled transformation with clarity, responsibility, and strategic foresight. This decision reflects meaningful growth as a leader, showcasing the capability to balance innovation with stability and to align AI investments with the company’s long-term success.',
          image: '',
          references: []
        },
        {
          title: 'Objective',
          description: 'The objective is to showcase how this decision reflects strong leadership competencies, responsible AI stewardship, and strategic marketing vision. It illustrates the ability to evaluate competing priorities, align AI investments with business outcomes, and lead cross‑functional teams toward customer‑centric innovation.',
          image: '',
          references: []
        },
        {
          title: 'Process',
          description: `
		  <ul>
				<li>Assessment of organizational priorities — analyzing revenue stability, customer churn patterns, and existing AI capabilities</li>
				<li>Comparison of strategic options — weighing the risks, timelines, and ROI of developing new AI products versus enhancing current models</li>
				<li>Leadership framing — interpreting the decision through the lens of executive responsibilities, customer strategy, and long-term growth</li>
				<li>Integration of AI ethics and governance — ensuring the decision aligns with responsible data use and transparent personalization practices</li>
				<li>Synthesis into a leadership narrative — crafting a cohesive document that reflects professional aspirations and executive competencies</li>
			</ul>	
		  `,
          image: '',
          references: []
        },
		
		{
          title: 'Tools',
		  description: 'Google Research, Microsoft Word, ChatGPT.',
          image: '',
          references: []
        },
        {
          title: 'Value Proposition',
          description: 'To make high-impact, customer-centric decisions that strengthen recurring revenue and improve customer experience. It positions the aspiring CMO as a leader who can translate AI capabilities into measurable business value while maintaining ethical standards and operational stability.',          
          image: '',
          references: []
        },
        {
          title: 'Relevance',
          description: 'The artifact is highly relevant to modern marketing leadership, where AI-driven personalization, retention strategies, and customer intelligence are core differentiators. It reflects the evolving expectations of CMOs to be both data-driven strategists and responsible AI leaders.',
          image: '',
          references: []
        },
		{
          title: 'Leadership Skills',
          description: `
            <ul>
              <li>Strategic planning — evaluating options based on ROI, risk, and alignment with business goals</li>
              <li>Ethical decision‑making — ensuring responsible use of customer data and transparent personalization</li>
              <li>Cross-functional leadership — guiding marketing, sales, product, and data science teams toward shared outcomes</li>
			  <li>AI literacy and technical competence — understanding how model enhancements improve customer behavior prediction and personalization</li>
			  <li>Customer-centric strategy — prioritizing retention as a core driver of sustainable growth</li>
            </ul>
			`,          
          image: '',
          references: []
        },
        {
          title: 'Key Takeaways',
          description: `
            <ul>
              <li>Enhancing existing AI models delivers faster ROI and lower risk than building new products</li>
              <li>The decision reflects strong strategic planning, customer‑centric thinking, and ethical leadership</li>
              <li>It demonstrates readiness to lead AI-enabled marketing transformation</li>
			  <li>It aligns with the CMO’s responsibility to maximize customer lifetime value and strengthen recurring revenue</li>
            </ul>
			`,          
          image: '',
          references: []
        },
        {
          title: 'Strategic Leadership',
          description: ``,
          image: '',
          references: [
            `<!--<a href="https://brightspace.indwes.edu/d2l/le/307215/discussions/threads/7064602/View" target="_blank">Discussion Thread</a>-->
            <a href="assets/document/assignments/artifact7/Strategic Leadership.pdf" target="_blank">Strategic Leadership</a>

            `
          ]
        }  
      ],
	  reference: ``   
    }	
  ];

  private activities: Activity[] = [
    { id: 1, title: 'Activity 1', description: 'Activity 1 description', date: 'Aug 2026', icon: '🏆' },
    { id: 2, title: 'Tech Speaker', description: 'Talk on AI and Data Analytics', date: 'Aug 2026', icon: '🎤' },
    { id: 3, title: 'Open Source', description: 'Contributed to projects', date: 'July 2026', icon: '💻' }
  ];

  private socialLinks: SocialLink[] = [
    { name: 'LinkedIn', icon: '💼', url: 'https://www.linkedin.com/in/kavita-rawat-271a38422' },
    //{ name: 'GitHub', icon: '🐙', url: 'https://github.com/kavitaraawat' },
    //{ name: 'Twitter', icon: '𝕏', url: 'https://twitter.com/kavitaraawat' },
    { name: 'Email', icon: '📧', url: 'mailto:kavita.rawat@myemail.indwes.edu' }
  ];

  private projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce',
      description: 'Full-stack platform with Angular & Node.js',
      image: '/assets/img/projects/ecommerce.png',
      tech: ['Angular', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Task Manager',
      description: 'Real-time task management app',
      image: '/assets/img/projects/ecommerce.png',
      tech: ['Angular', 'Firebase']
    },
    {
      id: 3,
      title: 'Weather App',
      description: 'Real-time weather with OpenWeatherMap API',
      image: '/assets/img/projects/ecommerce.png',
      tech: ['Angular', 'API']
    },
    {
      id: 4,
      title: 'Blog Platform',
      description: 'Full blogging platform with comments',
      image: 'https://via.placeholder.com/350x200?text=Blog',
      tech: ['React', 'Node.js']
    },
    {
      id: 5,
      title: 'Chat App',
      description: 'Real-time chat with WebSocket',
      image: 'https://via.placeholder.com/350x200?text=Chat',
      tech: ['Angular', 'Socket.io']
    },
    {
      id: 6,
      title: 'Portfolio',
      description: 'Modern portfolio with animations',
      image: 'https://via.placeholder.com/350x200?text=Portfolio',
      tech: ['Angular', 'SCSS']
    }
  ];

  private skillCategories: SkillCategory[] = [
    {
      name: 'Languages',
      skills: [
        { name: 'Java', level: 95 },
        { name: 'Python', level: 90 },
        { name: 'TypeScript', level: 92 },
        { name: 'JavaScript', level: 93 }
      ]
    },
    {
      name: 'Web Tech',
      skills: [
        { name: 'Angular', level: 95 },
        { name: 'React', level: 88 },
        { name: 'HTML/CSS', level: 98 },
        { name: 'Node.js', level: 90 }
      ]
    }
  ];

  private skillBadges: Skill[] = [
    { name: 'Java', icon: '☕' },
    { name: 'Python', icon: '🐍' },
    { name: 'JavaScript', icon: '⚡' },
    { name: 'Angular', icon: '⚙️' },
    { name: 'React', icon: '⚛️' },
    { name: 'Node.js', icon: '🏠' },
    { name: 'SQL', icon: '🗄️' },
    { name: 'MongoDB', icon: '🌿' },
    { name: 'Git', icon: '🔄' },
    { name: 'Docker', icon: '🐳' },
    { name: 'AWS', icon: '☁️' },
    { name: 'TypeScript', icon: '📘' }
  ];

  constructor() { }

  // Assignment methods
  getAssignments(): Assignment[] {
    return this.assignments;
  }

  getAssignmentById(id: number): Assignment | undefined {
    return this.assignments.find(a => a.id === id);
  }

  addAssignment(assignment: Assignment): void {
    assignment.id = Math.max(...this.assignments.map(a => a.id), 0) + 1;
    this.assignments.push(assignment);
  }

  updateAssignment(assignment: Assignment): void {
    const index = this.assignments.findIndex(a => a.id === assignment.id);
    if (index !== -1) {
      this.assignments[index] = assignment;
    }
  }

  deleteAssignment(id: number): void {
    this.assignments = this.assignments.filter(a => a.id !== id);
  }

  // Activity methods
  getActivities(): Activity[] {
    return this.activities;
  }

  getActivityById(id: number): Activity | undefined {
    return this.activities.find(a => a.id === id);
  }

  addActivity(activity: Activity): void {
    activity.id = Math.max(...this.activities.map(a => a.id), 0) + 1;
    this.activities.push(activity);
  }

  updateActivity(activity: Activity): void {
    const index = this.activities.findIndex(a => a.id === activity.id);
    if (index !== -1) {
      this.activities[index] = activity;
    }
  }

  deleteActivity(id: number): void {
    this.activities = this.activities.filter(a => a.id !== id);
  }

  // Social Links methods
  getSocialLinks(): SocialLink[] {
    return this.socialLinks;
  }

  // Project methods
  getProjects(): Project[] {
    return this.projects;
  }

  getProjectById(id: number): Project | undefined {
    return this.projects.find(p => p.id === id);
  }

  addProject(project: Project): void {
    project.id = Math.max(...this.projects.map(p => p.id), 0) + 1;
    this.projects.push(project);
  }

  updateProject(project: Project): void {
    const index = this.projects.findIndex(p => p.id === project.id);
    if (index !== -1) {
      this.projects[index] = project;
    }
  }

  deleteProject(id: number): void {
    this.projects = this.projects.filter(p => p.id !== id);
  }

  // Skill methods
  getSkillCategories(): SkillCategory[] {
    return this.skillCategories;
  }

  getSkillBadges(): Skill[] {
    return this.skillBadges;
  }

  // Profile data - could be expanded with API call later
  getProfileData() {
    return {
      name: 'Dont Use this section',
      title: 'AI & Data Analytics Graduate Student',
      bio: 'Welcome to my learning portfolio! I am passionate about learning AI and data analytics and improving skills for my career growth. This portfolio showcases my academic journey and related work. This portfolio is designed for educators, industry professionals, technical recruiters, students and potential collaborators who are interested in understanding how AI/ML students are developing both technical skills and ethical awareness.',
      profileImage: 'assets/img/portfolio/profile.png',
      stats: {
        projects: 25,
        assignments: 15,
        skills: 10
      }
    };
  }
}
