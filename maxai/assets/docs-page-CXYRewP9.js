import{a as e}from"./rolldown-runtime-Dqfqb5bO.js";import{n as t,t as n}from"./jsx-runtime-Cc3nFHAr.js";import{Sn as r}from"./useAnchoredPopupScrollLock-Ck-g33sI.js";import{l as i,u as a}from"./chunk-LFPYN7LY-CgIoIp2c.js";import{V as o}from"./createLucideIcon-C95oaw_o.js";import{t as s}from"./input-DGNp_Jw0.js";import{a as c,i as l,l as u,p as d,u as f}from"./auth-request-DvWk2EHh.js";import{o as p}from"./drawer-DTvlmdcz.js";import{c as m}from"./DialogTitle-C8cYjwRi.js";import{t as h}from"./arrow-left-DmrJu3d3.js";import{t as g}from"./chevron-down-iaWvHM7h.js";import{t as _}from"./chevron-left-VV352Hxf.js";import{t as v}from"./chevron-right-BifUJie4.js";import{t as y}from"./chevron-up-Bx0GsFw6.js";import{t as b}from"./download-DBxsLLY6.js";import{t as x}from"./file-text-D4XLJ3T7.js";import{r as S,t as C}from"./bottom-sheet-CYRHapRc.js";import{t as ee}from"./plus-B7LNjhX3.js";import{t as te}from"./search-Wc1fIPJ3.js";import{t as w}from"./upload-CFBAnFz3.js";import{o as T,r as E,s as D,t as O}from"./dialog-B-YJ5Gl5.js";import{t as k}from"./skeleton-CWJMfORK.js";import{t as A}from"./list-skeleton-CM2hL0UW.js";import{C as ne,E as re,Jr as j,L as ie,S as ae,T as oe,Ur as M,V as se,f as ce,it as N,v as le,x as ue,y as de}from"./index-2w0ishQc.js";/* empty css                       */var P=e(t(),1),F=[{id:`skill-concept`,group:`技能规范`,title:`优质技能介绍`,paragraphs:[`Skill 是带有清晰触发条件和执行步骤的可复用能力。好的技能只解决一个明确问题，输入、输出、限制和失败处理都可被用户理解。`],bullets:[`使用真实业务语言描述触发场景，不要只写“万能助手”。`,`优先复用现有工具，避免在技能包中重复实现平台能力。`,`将示例和边界条件写进说明，便于用户判断是否适用。`]},{id:`skill-spec`,group:`技能规范`,title:`技能编写规范`,paragraphs:[`技能目录必须包含 SKILL.md。文件顶部使用 frontmatter 描述 name 和 description，正文按“用途、输入、步骤、输出、限制、示例”组织。`],bullets:[`目录名使用小写字母、数字和连字符，name 与目录保持一致。`,`生成文件统一写入 /workspace/uploads/，不要覆盖用户原始文件。`,`不得硬编码密码、token、私钥或内部地址；敏感配置从环境或服务配置读取。`,`依赖在 DEPENDENCIES.md 中声明，脚本必须有明确错误处理。`],code:`---
name: example-skill
description: 将会议纪要整理为行动项表格
---`},{id:`skill-development`,group:`技能规范`,title:`技能开发指南`,paragraphs:[`开发时先用最小输入验证主流程，再补充空文件、格式错误、权限不足和工具失败等边界。提交前检查输出路径、文件名、编码和可重复执行性。`],bullets:[`每一步都说明输入和预期输出，便于定位失败位置。`,`不要依赖当前目录或机器上的私有文件，使用工作区绝对路径。`,`用一份脱敏样例完成回归，确认重复运行不会破坏既有结果。`]}],I=(e,t)=>({type:`image`,src:`v57-expert-${e}.png`,alt:t}),L=(e,t)=>({type:`image`,src:`v57-project-${e}.png`,alt:t}),fe=[{id:`experts`,level:2,title:`专家/专家团`,blocks:[{type:`paragraph`,text:`MaxAI 将专家/专家团融入「场景广场」，您可以添加和管理您的专家/专家团，或直接使用平台提供的专家/专家团，协助您完成任务。`},{type:`subheading`,text:`一、进入专家/专家团`},{type:`paragraph`,text:`点击左侧「场景广场」，在页面的上方选择“专家/专家团”，进入专家/专家团页面，页面默认显示平台提供的专家/专家团。`},I(1,`进入专家/专家团`),{type:`subheading`,text:`二、使用专家/专家团`},{type:`paragraph`,text:`点击平台提供的专家/专家团，或“我的专家/专家团”页签下的某一专家/专家团，弹出专家/专家团页面，点击“立即召唤”，进入使用对话界面。`},I(2,`专家/专家团列表`),I(3,`立即召唤专家/专家团`),{type:`paragraph`,text:`点击上图所示的“立即召唤”，即进入执行界面，选择对话框上方的提示词，或直接在输入框输入指令，发送，专家/专家团即开始执行任务。`},I(4,`专家/专家团对话`),{type:`subheading`,text:`三、添加我的专家/专家团`},{type:`paragraph`,text:`在“专家/专家团”页签页面，点击页面右上方的“创建专家/专家团”，即进入专家/专家团创建界面。或在我的专家/专家团页签页面中点击“创建专家/专家团”。`},I(5,`创建专家/专家团入口`),I(6,`我的专家/专家团创建入口`),{type:`paragraph`,text:`在创建专家/专家团界面，按照输入框的要求输入专家/专家团“名称”和“请补充成员角色”信息。`},I(7,`填写专家/专家团信息`),{type:`paragraph`,text:`例如：创建一个“软件开发”的专家/专家团，角色包括“需求分析师、系统经理、代码开发工程师、软件测试员、上线部署工程师、运维工程师”，输入完毕，点击发送，平台即执行创建专家/专家团。`},I(8,`提交创建指令`),{type:`paragraph`,text:`发送指令后，平台执行专家/专家团创建。`},I(9,`专家/专家团创建过程`),{type:`paragraph`,text:`在创建过程中，可以查看专家/专家团的创建进度，点击页面的“任务计划”可展开查看当前专家/专家团的创建进度。`},I(10,`查看创建进度`),{type:`paragraph`,text:`创建好的专家/专家团，在“我的专家/专家团”页签页面展示，点击“召唤”即可使用。`},I(11,`我的专家/专家团列表`),I(12,`召唤我的专家/专家团`),{type:`subheading`,text:`四、管理我的专家/专家团（编辑、删除）`},{type:`paragraph`,text:`在“我的专家/专家团”页签页面，鼠标至于某一专家/专家团，点击该专家/专家团右上角的“...”，出现”编辑、删除“管理功能，即可对该专家/专家团进行编辑、删除操作。`},I(13,`编辑或删除专家/专家团`)]},{id:`projects-overview`,level:2,title:`项目`,blocks:[{type:`paragraph`,text:`MaxAI 的项目应用功能，提供团队协助事项的管理，实现与团队一起规划事项、共享任务和文件。`},{type:`paragraph`,text:`点击MaxAI左侧“项目”菜单名称，进入项目应用功能界面，界面默认显示与我相关的项目信息。`},L(1,`项目页面`)]},{id:`projects-create`,level:2,title:`新建项目`,blocks:[{type:`paragraph`,text:`MaxAI平台用户都有新建项目的权限，在“项目”菜单界面，点击界面右上角的“新建项目”功能按钮，执行项目新建操作。`},L(2,`新建项目入口`),{type:`paragraph`,text:`在弹出的项目新建界面，输入项目名称（必填），项目描述（非必填），点击“创建项目”完成项目的新建。`},L(3,`填写项目名称和描述`),L(4,`项目创建完成`)]},{id:`projects-manage`,level:2,title:`管理我的项目`,blocks:[{type:`paragraph`,text:`在“我的项目”页面，点击某一项目右上角的“...”，出现”重命名、删除“管理功能，即可对该项目进行重命名、删除操作。`},L(5,`重命名或删除项目`)]},{id:`projects-invite`,level:2,title:`项目成员邀请`,blocks:[{type:`paragraph`,text:`点击某一项目，进入项目应用界面，点击页面右上角的“邀请”功能按钮，实现项目成员的添加操作。`},L(6,`项目成员邀请入口`),{type:`paragraph`,text:`点击上图所示的“添加成员”功能按钮，在弹出的“添加成员”页面框中搜索用户并邀请。`},{type:`paragraph`,text:`在“搜索用户并邀请”输入框，输入需要邀请的人员，页面显示匹配的人员信息。`},{type:`paragraph`,text:`点击搜索出来的人员信息，成功邀请到项目团队。`},{type:`paragraph`,text:`成员邀请成功后，被邀请的成员，在“项目”菜单界面，可查看到该项目，及项目的计划、任务和资产信息。`}]},{id:`projects-activity`,level:2,title:`项目动态`,blocks:[{type:`paragraph`,text:`项目动态显示项目执行过程中，各项目成员在项目执行过程中的操作动态记录信息，包括与我相关、成员动态，点击分别显示对应的信息内容，可以清晰的了解项目执行过程中各成员的所有动态信息。`},{type:`subheading`,text:`与我相关的动态`},L(12,`与我相关的项目动态`),{type:`subheading`,text:`成员动态信息`},L(13,`项目成员动态`),{type:`paragraph`,text:`发布留言，可随时对项目情况、项目成员发送留言信息。`},L(14,`发布项目留言`),{type:`paragraph`,text:`并可对留言进行回复、编辑、删除操作。`},L(15,`回复或管理留言`)]},{id:`projects-plan`,level:2,title:`项目计划`,blocks:[{type:`paragraph`,text:`项目计划提供项目当前制定的全部计划信息，及各计划的进度情况。`},{type:`subheading`,text:`一、项目计划新建`},{type:`paragraph`,text:`在项目的“计划”页签，可点击页面右上角的“新建事项”按钮，或者直接在对话框输入项目计划事项，创建新的项目事项。`},L(16,`新建计划事项`),{type:`paragraph`,text:`新建事项时，“标题”（必填），可选择成员，把新建的事项分派给对应的成员。`},L(17,`填写事项标题并分派成员`),{type:`paragraph`,text:`可通过对话的方式创建项目计划事项及分派成员。`},L(18,`通过对话创建计划事项`),{type:`subheading`,text:`二、项目计划进度`},{type:`paragraph`,text:`项目创建成功后，在“计划”页签展示计划事项，及各计划事项的进度情况。`},L(19,`查看项目计划进度`)]},{id:`projects-plan-manage`,level:2,title:`项目计划管理`,blocks:[{type:`paragraph`,text:`对项目成员制定的项目计划，可进行项目计划指派、设定开始和完成时间、更新项目状态。`},{type:`paragraph`,text:`点击某一项目计划，在弹出的事项详情界面，可查看对应事项的信息，动态，即可调整事项的状态，设置处理人和优先级。`},{type:`paragraph`,text:`一、事项详情和动态信息：提供计划事项的详情查看、附件上传及计划事项执行过程中的动态展示。`},L(20,`事项详情和动态`),{type:`paragraph`,text:`二、事项前置、状态更新、处理人设置：设置当前计划事项的前置事项、当前状态及处理人设置。`},L(21,`设置前置事项和处理人`),{type:`paragraph`,text:`三、时间计划设置：设置事项的开始和结束时间。`},L(22,`设置计划时间`),{type:`paragraph`,text:`四、评论发布：执行过程中提供评论的发送和查看。`},L(23,`查看和发布事项评论`)]},{id:`projects-assets`,level:2,title:`项目资产`,blocks:[{type:`paragraph`,text:`项目资产是项目执行过程中，项目成员上传和执行过程中存储的文件信息。`},{type:`paragraph`,text:`项目资产可新建文件夹、上传文件，也可以直接通过在对话的方式上传文件、文字信息直接存储在项目资产。`},{type:`subheading`,text:`一、资产文件夹和文件上传`},{type:`paragraph`,text:`点击界面右上方的“新建文件夹”和“上传文件”可新建文件夹和上传文件，作为项目资产。`},L(24,`新建文件夹和上传项目文件`),{type:`subheading`,text:`二、对话输入内容存储为项目资产`},{type:`paragraph`,text:`通过对话的方式，实现对应信息存储为项目资产。`},L(25,`通过对话保存项目资产`),{type:`subheading`,text:`三、项目资产信息查看`},{type:`paragraph`,text:`点击项目资产列表信息，显示对应资产的明细信息。`}]}],R=[{id:`getting-started`,title:`入门指南`,children:[{id:`intro`,title:`简介`},{id:`quick-start`,title:`快速开始`},{id:`create-task`,title:`创建任务`},{id:`task-chat`,title:`任务对话`},{id:`task-management`,title:`任务管理`},{id:`result-view`,title:`结果查看`},{id:`first-task`,title:`开启你的第一个任务`}]},{id:`advanced-guide`,title:`从入门到精通指南`,children:[{id:`new-chat`,title:`新建对话`},{id:`scenario-square`,title:`场景广场`},{id:`projects-overview`,title:`项目`,children:[{id:`projects-create`,title:`新建项目`},{id:`projects-manage`,title:`管理我的项目`},{id:`projects-invite`,title:`项目成员邀请`},{id:`projects-activity`,title:`项目动态`},{id:`projects-plan`,title:`项目计划`},{id:`projects-plan-manage`,title:`项目计划管理`},{id:`projects-assets`,title:`项目资产`}]},{id:`automation-task`,title:`自动化任务`},{id:`optimization-advice`,title:`优化建议`},{id:`forest-co-building`,title:`森林共建计划`},{id:`service-config`,title:`服务配置`},{id:`email-guide`,title:`集团统邮接入指南`}]}],z=(e,t,n)=>({type:`image`,src:`v5-image${e}.png`,alt:t,...n?{crop:n}:{}}),B=(e,t,n)=>({type:`image`,src:`v57-image${e}.png`,alt:t,...n?{crop:n}:{}}),pe=[{id:`getting-started`,level:1,title:`入门指南`,blocks:[]},{id:`intro`,level:2,title:`简介`,blocks:[{type:`paragraph`,text:`MaxAI 是面向企业内部办公场景的智能 AI 助手平台。您只需用自然语言描述需求，MaxAI 便能理解意图、调用场景技能，协助完成文档处理、邮件监控、数据分析、自动化任务等工作，并交付可验收的结果。`},{type:`subheading`,text:`一、核心能力`},{type:`paragraph`,text:`理解自然语言：用一句话下达任务，无需复杂操作步骤。`},{type:`paragraph`,text:`场景技能驱动：通过场景广场选用行业/办公场景，快速进入专业工作模式。`},{type:`paragraph`,text:`技能扩展能力：安装 docx、pdf、xlsx、pptx 等技能包，扩展 AI 可执行动作。`},{type:`paragraph`,text:`邮箱渠道接入：支持集团统邮邮箱通道接入。`},{type:`paragraph`,text:`自动化任务：支持定时任务与事件触发，7×24 小时自动执行`},{type:`subheading`,text:`二、适用场景`},{type:`list`,items:[`文档生成与整理：工作报告、技术文档、会议纪要等。`,`邮件处理：未读汇总、主题巡检、自动催办与简报。`,`表格与数据分析：Excel 处理、报表合并与可视化。`,`办公自动化：定时日程、文件整合、OA 公文检查等。`]},{type:`subheading`,text:`三、与传统 AI 对话的区别`},{type:`table`,rows:[[`传统 AI 对话`,`MaxAI`],[`只能对话给建议`,`可执行任务并交付结果`],[`固定问答`,`场景  + 通道连接`],[`单轮问答为主`,`支持多轮对话、自动化、历史任务`],[`文字回复`,`文件、报告、执行记录等可验收产物`]]}]},{id:`quick-start`,level:2,title:`快速开始`,blocks:[{type:`subheading`,text:`一、产品概述`},{type:`paragraph`,text:`MaxAI 定位为广东省移动内部应用，提供PC端作为核心入口。登录后，您可通过左侧菜单进入新建对话、场景广场、自动化任务、森林共建计划、服务配置等模块功能使用。`},{type:`subheading`,text:`二、环境要求`},{type:`list`,items:[`网络：支持广东省移动内网访问。`,`浏览器：建议使用 Chrome浏览器。`,`登录：集约化OA门户（新Portal） → 顶部导航栏 →  AI应用门户 → MaxAI。`,`账号：首次使用需开通MaxAI权限，联系运营负责人申请，邮件内容包括：申请人的公司/部门、姓名、Portal账号信息。`]},{type:`note`,text:`注：后续需要补充上传已签章的《员工服务承诺函》，具体补签时间待定。`},z(1,`登录 MaxAI`),{type:`subheading`,text:`三、各区域功能简介`},z(2,`各区域功能简介`),{type:`table`,rows:[[`区域`,`MaxAI`],[`左侧边栏`,`新建对话、场景广场、自动化任务、森林共建计划、服务配置等`],[`对话区`,`核心交互区域，包含欢迎页、消息列表与输入框工具栏`],[`结果区`,`右侧面板，展示工作空间文件、产物预览与执行详情`]]}]},{id:`create-task`,level:2,title:`创建任务`,blocks:[{type:`subheading`,text:`一、新建任务​`},{type:`paragraph`,text:`MaxAI 核心优势是理解自然语言。您只需一句话描述需求，它就能自主规划和执行。`},{type:`list`,items:[`点击左侧「新建对话」进入对话页。`,`在输入框中描述您的需求，例如：「帮我汇总今天未读邮件并生成简报」。`,`可选：在“+”号选择场景，点击模型切换模型，选择工作目录可选定成果存放位置。`,`点击发送，MaxAI 开始执行任务。`]},B(3,`新建任务`),{type:`subheading`,text:`二、上传文件`},{type:`list`,items:[`上传文件：支持文档、表格、图片等作为任务输入。`]},z(4,`上传文件`),{type:`subheading`,text:`三、选择场景`},{type:`list`,items:[`从场景列表选用邮件监控、文件整合等预设场景。`,`从欢迎页的场景中选用预设场景。`,`从场景广场详情页选用预设场景，预设提示词可自动带到对话框，快速开启对话。`]},B(5,`从场景列表选择场景`),B(6,`从欢迎页选择场景`),z(7,`从场景广场详情页选择场景`),{type:`subheading`,text:`任务创建成功`},{type:`paragraph`,text:`任务创建成功后：`},{type:`list`,items:[`新任务会出现在左侧任务列表中。`,`对话区会持续展示 MaxAI 的执行过程和输出内容。`,`右侧结果区会根据任务类型展示产物、文件、变更和预览等结果。`,`您可以继续补充消息，或同时创建其他任务并行推进。`]},z(8,`任务创建成功`)]},{id:`task-chat`,level:2,title:`任务对话`,blocks:[{type:`subheading`,text:`对话方式`},{type:`paragraph`,text:`对话发起后，您可在对话区与 MaxAI 持续交互，追问、补充文件或调整要求。`},z(9,`任务对话`),{type:`subheading`,text:`顶部操作​`},{type:`paragraph`,text:`对话区顶部除了显示当前任务标题，还提供对话内搜索、打开右侧边栏`},z(10,`顶部操作`),{type:`subheading`,text:`文件和图片上传`},{type:`paragraph`,text:`除了直接输入文字，您也可以补充文件或图片作为上下文：`},{type:`list`,items:[`上传文件：支持在输入框选「文件」或右拉栏文件区的「上传」按钮上传文件。`,`文件功能：右拉栏的文件区负责管理待AI处理和AI已处理的全部文件。您可在此新建目录、新建文件、上传到当前文件、搜索文件、下载文件、编辑已生成文件，或将已生成文件上传到个人知识库。`,`文件类型：支持 PDF、Word、TXT、Markdown、RTF、Excel、CSV、TSV、PPT、常见图片（JPG/PNG/GIF/BMP）、ZIP/RAR 压缩包以及各类编程语言代码文件。`]},z(11,`文件和图片上传`)]},{id:`task-management`,level:2,title:`任务管理`,blocks:[{type:`subheading`,text:`一、自动化任务`},{type:`paragraph`,text:`MaxAI 核心能力是解放重复性工作，如果你有重复或定时任务的，可进入「自动化任务」设置自动化任务。`},B(12,`自动化任务入口`),{type:`subheading`,text:`二、聊天列表`},{type:`paragraph`,text:`在左侧边栏的「聊天列表」会显示您创建过的任务（自动化任务+新对话任务），方便您随时回看、继续处理和切换上下文。`},{type:`list`,items:[`点击「会话名称」进入历史聊天页，支持查看历史聊天记录。`,`可对聊天记录进行搜索、重命名、删除、置顶等操作。`]},B(13,`聊天列表`)]},{id:`result-view`,level:2,title:`结果查看`,blocks:[{type:`subheading`,text:`一、右侧结果区`},{type:`paragraph`,text:`任务执行过程中，右侧会显示结果区，用来查看会话过程的执行状态和产出的文件。`},{type:`list`,items:[`设置：查看会话过程执行状态，重启沙箱等操作。`,`文件：可查看工作任务的全部文件，包括已上传的文件和AI 生成的交付物。`]},z(14,`右侧结果区设置`),z(15,`右侧结果区文件`),{type:`subheading`,text:`二、查看与处理`},{type:`list`,items:[`点击文件名可重命名、删除、下载或上传至个人知识库。`,`其中.md 和 .txt 格式支持在线查看或编辑。`,`确认生成文件符合预期后，可结束任务；如需调整，可继续追问修改。`]},z(16,`文件查看与处理`),z(17,`文件在线编辑`)]},{id:`first-task`,level:2,title:`开启你的第一个任务`,blocks:[{type:`paragraph`,text:`首次使用 MaxAI 时，建议按以下步骤完成初始化并发起第一个任务。`},{type:`subheading`,text:`第一步：登录MaxAI`},{type:`paragraph`,text:`内网登录：集约化OA门户（新Portal） → 顶部导航栏 →  AI应用门户 → MaxAI。`},z(1,`登录 MaxAI`),{type:`subheading`,text:`第二步：配置通道`},{type:`paragraph`,text:`进入MaxAI界面后，可先在「服务配置」界面配置模型和通道。`},{type:`list`,items:[`模型：不需要自行配置，平台已默认使用模型。`,`通道：需自行配置，当前支持集团统一邮件通道。您可参照「配置指南」进行操作，支持绑定多个邮箱。`]},z(18,`服务配置`),{type:`subheading`,text:`第三步：新建对话`},{type:`list`,items:[`点击「新建对话」，开始创建任务。`]},z(19,`新建对话`),{type:`subheading`,text:`第四步：描述并发送任务`},{type:`paragraph`,text:`在对话框中描述你的任务要求：`},{type:`paragraph`,text:`示例：「帮我新建一个邮件群组，名称叫“邮件测试小组”，并给该群组写一封邮件草稿，主题为“【测试】AI应用工具使用情况收集”，正文为“请填写附件，并于今天下午5点前回复，谢谢。”，并把 Excel 表作为附件放在邮件里。」`},{type:`paragraph`,text:`点击发送，等待 MaxAI 执行。`},z(20,`发送任务`,{left:.33681,sourceWidth:1705,sourceHeight:899}),{type:`subheading`,text:`第五步：查看结果`},{type:`paragraph`,text:`在对话区查看任务结果：`},z(21,`查看对话结果`,{left:.24881,sourceWidth:1489,sourceHeight:895}),{type:`paragraph`,text:`在邮件草稿箱中找到生成的结果，并自主选择是否需要点击发送：`},z(22,`查看邮件草稿`)]},{id:`advanced-guide`,level:1,title:`从入门到精通指南`,blocks:[{type:`paragraph`,text:`以下章节介绍 MaxAI 各功能模块的详细用法，建议按顺序阅读。`}]},{id:`new-chat`,level:2,title:`新建对话`,blocks:[{type:`paragraph`,text:`对话页底部的输入工具栏是发起与配置任务的核心入口。`},{type:`subheading`,text:`一、界面介绍`},{type:`subheading`,text:`1. 场景选择`},{type:`list`,items:[`点击「场景」按钮，搜索已有场景。`,`选定场景后，MaxAI 将按场景预设的提示词与能力执行任务。`]},B(23,`场景列表选择`),{type:`subheading`,text:`2. 场景选择`},{type:`list`,items:[`在「欢迎区」，选择常用场景，如邮件监控、文件整合、PPT 生成等场景。`,`场景以标签形式嵌入输入框，任务执行时将自动调用对应能力。`]},B(24,`欢迎区选择场景`),{type:`subheading`,text:`3. 文件上传`},{type:`list`,items:[`点击上传按钮，添加文档、表格、图片等附件。`,`已上传文件显示在输入框上方，可随时移除。`]},B(25,`文件上传`),{type:`subheading`,text:`4. 模型选择`},{type:`list`,items:[`点击页面对话框的模型，可选择当前发起的对话计划使用的模型。`]},B(26,`模型选择`),{type:`subheading`,text:`5. 选择工作目录`},{type:`list`,items:[`点击对话框下方“选择工作目录”，可选择当前会话生成的文档存放的文件夹，如不选择，则自动生成一个当前时间的文件夹。`]},B(27,`选择工作目录`),{type:`subheading`,text:`6、批量添加文件到对话`},{type:`list`,items:[`右键点击对话框右边“文件”下的某一文件，点击“批量操作”，可多选文件和文件夹。`]},B(28,`批量选择文件`),{type:`list`,items:[`选择后，点击页面右下角的“添加到对话”，自动把选定的文件添加到对话中。`]},B(29,`添加文件到对话`),B(30,`批量添加完成`),{type:`subheading`,text:`二、对话流程`},{type:`paragraph`,text:`在新建对话界面，选择场景 → 输入框描述任务 → 上传必要文件 → 发送。`},{type:`paragraph`,text:`每个对话对应独立任务，支持通过切换左侧聊天列表管理多任务。`},B(31,`新建对话流程`)]},{id:`scenario-square-main`,level:2,title:`场景广场`,blocks:[{type:`paragraph`,text:`MaxAI 将专家能力融入「场景广场」，您只需选用不同职能场景能力，AI 便会以对应行业专家的视角和方法，协助您完成任务。`},{type:`subheading`,text:`一、进入场景广场`},{type:`paragraph`,text:`点击左侧「场景广场」，选择所需场景，如通用办公、法律类、财务类、审计类等。`},B(32,`进入场景广场`),{type:`subheading`,text:`二、使用场景`},{type:`list`,items:[`点击场景卡片查看详情，阅读适用场景说明与推荐提示词。`,`选择提示词，点击「立即使用」跳转至对话页并自动带入场景提示词。`]},B(33,`场景详情`),B(34,`立即使用场景`)]},{id:`personal-skills`,level:2,title:`个人技能`,blocks:[{type:`paragraph`,text:`MaxAI 将个人技能融入「场景广场」，您可以添加和管理您的个人技能，协助您完成任务。`},{type:`paragraph`,text:`如需向指定用户授权，可在「森林共建计划」申请上架。审批并授权后，用户可在「个人技能」中的「授权技能」查看。`},{type:`subheading`,text:`一、进入个人技能`},{type:`paragraph`,text:`点击左侧「场景广场」，在页面的上方选择“个人技能”，进入个人技能页面，页面展示个人历史已添加的技能信息。`},B(35,`进入个人技能`),{type:`subheading`,text:`二、使用个人技能`},{type:`paragraph`,text:`点击个人技能，弹出个人技能信息界面，点击“立即使用”，进入使用对话界面。`},B(36,`个人技能详情`),B(37,`立即使用个人技能`),{type:`subheading`,text:`三、添加个人技能`},{type:`paragraph`,text:`在“个人技能”页签页面，点击页面右上方的“添加技能”，再点击“上传技能”，进入技能包上传界面。`},B(38,`添加个人技能`),B(39,`上传技能包`),{type:`paragraph`,text:`选择技能包，系统自动执行技能包规范性、安全检查。`},B(40,`技能包检查`),{type:`paragraph`,text:`检查通过，点击“提交安装”，完成个人技能的安装操作。`},B(41,`提交安装`),{type:`paragraph`,text:`安装好的个人技能，在“个人技能”页签页面展示，即可进行使用。`},B(42,`已安装个人技能`),{type:`subheading`,text:`四、分享个人技能`},{type:`paragraph`,text:`在“个人技能”页签页面，点击该技能打开技能详情，再点击“分享”，进入技能分享界面，可以将个人技能分享给其他人进行使用。`},{type:`image`,src:`v60-image43.png`,alt:`分享入口`},{type:`image`,src:`v60-image44.png`,alt:`选择分享对象`},{type:`paragraph`,text:`勾选需要分享的人即可进行技能分享，被分享的人可以在“场景广场”功能中右上角消息中心看到消息。点开消息中心界面可查看被分享技能，选择接受分享并安装后即可在个人技能中使用该技能，也可选择拒绝该技能的分享。`},{type:`image`,src:`v60-image45.png`,alt:`消息中心`},{type:`image`,src:`v60-image46.png`,alt:`接收技能分享`},{type:`subheading`,text:`五、管理个人技能`},{type:`paragraph`,text:`在「个人技能」页签，将鼠标移到技能卡片上，点击右上角的「…」打开管理菜单。`},{type:`paragraph`,text:`重命名：即设置页面显示的技能名称信息。`},{type:`paragraph`,text:`编辑：点击后，页面跳转到对话框页面，可对该技能进行修改编辑。`},{type:`paragraph`,text:`置顶（取消置顶）：设置对应技能排列顺序，置顶则排在最前面，取消置顶则按照安装的顺序排列。`},{type:`paragraph`,text:`下载：点击实现把该技能包下载到用户本地计算机。`},{type:`paragraph`,text:`卸载：点击在个人技能卸载该技能。`},{type:`image`,src:`v60-image47.png`,alt:`个人技能管理菜单`},{type:`subheading`,text:`六、维护个人技能提示词`},{type:`paragraph`,text:`在技能详情页可添加、修改或删除提示词。点击「保存」后更改生效，添加的提示词可在会话区直接使用。`},{type:`image`,src:`v60-image48.png`,alt:`维护技能提示词`},{type:`image`,src:`v60-image49.png`,alt:`会话区使用提示词`},{type:`subheading`,text:`七、查看授权技能`},{type:`paragraph`,text:`如果您的个人技能想分享给指定用户使用，先在「森林共建计划」申请上架，通过审批由平台指定授权后，即可在「个人技能」-「授权技能」处查看和管理。`},{type:`paragraph`,text:`（注意只有授权后的授权用户才能看到该菜单页签，未授权的没有）`},{type:`image`,src:`v60-image50.png`,alt:`授权技能`}]},...fe,{id:`automation-task`,level:2,title:`自动化任务`,blocks:[{type:`paragraph`,text:`MaxAI 自动化任务用于将重复性办公工作交给 AI 按规则自动执行。与一次性对话不同，自动化任务可配置定时触发、事件触发或手动运行，适合邮件巡检、日程提醒等 7×24 小时场景。`},{type:`subheading`,text:`一、适用场景`},{type:`table`,rows:[[`场景`,`说明`],[`邮件监控`,`定时检查未读/主题邮件，汇总简报或催办`],[`事件提醒`,`收到含关键词的新邮件时自动推送摘要`],[`定时日程`,`每日固定时间提醒待办事项`],[`文件整合`,`按模板定期合并、整理文档`]]},{type:`subheading`,text:`二、进入自动化任务`},{type:`list`,items:[`点击左侧导航「自动化任务」。`,`进入自动化任务，在该界面可以「新建任务」、查看「我的任务」与「执行日志」。`]},B(83,`自动化任务页面`),{type:`subheading`,text:`三、创建自动化任务`},{type:`subheading`,text:`方式一：手工创建`},{type:`list`,items:[`点击「新建任务」。`,`创建自动化任务，填写任务名称、调度类型、设置生效日期区间、填写任务详情。`,`点击「保存任务」，完成本次任务创建。`]},B(84,`手工创建自动化任务`),{type:`subheading`,text:`方式二：从模版添加`},{type:`list`,items:[`点击「我的任务」。`,`选择从模板添加任务到我的任务中直接使用。`]},B(85,`从模板添加自动化任务`),{type:`subheading`,text:`四、我的任务`},{type:`paragraph`,text:`在我的任务进行任务管理，选择已创建的任务。任务详情页可以：`},{type:`list`,items:[`启用/停用任务、查看任务详情、手动运行任务、 编辑/删除任务。`]},B(86,`我的任务列表`),B(87,`任务详情`),{type:`subheading`,text:`五、查看执行日志`},{type:`paragraph`,text:`在「执行日志」，查看任务执行情况，包括执行时间、执行状态、执行详情。`},B(88,`执行日志`),{type:`subheading`,text:`六、与普通对话的区别`},{type:`paragraph`,text:`自动化任务与普通对话的区别：`},{type:`table`,rows:[[`普通对话`,`自动化任务`],[`用户发起，一次性`,`按规则自动或重复执行`],[`即时问答、临时处理`,`周期性、重复性工作`],[`场景/技能随对话选用`,`通常绑定固定场景与工作流`],[`在对话历史中查看`,`在执行日志中统一查看`]]}]},{id:`optimization-advice`,level:2,title:`优化建议`,blocks:[{type:`paragraph`,text:`MaxAI 希望在您使用过程中，反馈产品体验交互改进意见，帮助 MaxAI 持续迭代。`},{type:`list`,items:[`在左侧导航「优化建议」，在页面右侧「新增反馈」进入。`]},B(89,`进入优化建议`),{type:`paragraph`,text:`在新增反馈界面，填写交互体验、场景技能等建议，上传相关附件或示图提交即可。`},B(90,`新增优化建议`)]},{id:`forest-co-building`,level:2,title:`森林共建计划`,blocks:[{type:`paragraph`,text:`在「森林共建计划」可提交自研技能。技能上线后，如需调整说明或更新技能包，可通过「版本更新」发起变更。`},{type:`subheading`,text:`一、技能上传`},{type:`list`,items:[`点击左侧导航「森林共建计划」，进入技能列表，点击「新增技能」上传技能。`,`填写技能名称、描述、适用场景、提问示例等内容及上传技能包和测试用例或报告，填写后点击「规范性检查」校验，再「提交」即可。`,`提交后，经平台规范性检查、安全审核后技能即可上回到「场景广场」提供使用。`]},B(91,`森林共建计划技能列表`),B(92,`新增技能`),{type:`subheading`,text:`二、技能更新`},{type:`list`,items:[`点击左侧导航「森林共建计划」，进入技能列表。`,`在已上线技能的操作列，将鼠标悬停在「版本更新」上，选择「涉及技能包」或「不涉及技能包」。`]},B(93,`技能版本更新`),{type:`subheading`,text:`1）涉及技能包`},{type:`paragraph`,text:`适用于需要更换技能包的更新。更新技能信息后上传 zip 技能包，点击「测试」校验，再「提交」即可。`},B(94,`涉及技能包的版本更新`),{type:`subheading`,text:`2 ） 不涉及技能包`},{type:`paragraph`,text:`适用于仅修改技能名称、描述、适用场景、提问示例等内容。填写后直接「提交」即可，无需上传技能包。`},B(95,`不涉及技能包的版本更新`),{type:`subheading`,text:`三、技能审批`},{type:`paragraph`,text:`在技能审批界面「回复意见」处填写技能变更说明或者“选择常用意见”，在“下一步责任人”处可添加人员和删除人员，填写后点击「提交」即可。`},B(96,`技能审批`)]},{id:`service-config`,level:2,title:`服务配置`,blocks:[{type:`paragraph`,text:`MaxAI 通过「服务配置」中的通道实现邮箱与平台的连接。`},{type:`subheading`,text:`一、支持的通道类型`},{type:`list`,items:[`邮箱（Email）：集团统邮`]},{type:`paragraph`,text:`（目前只支持MaxAI发送消息到集团统邮邮箱，不支持集团统邮发送消息到MaxAI）。`},{type:`subheading`,text:`二、邮箱配置`},{type:`list`,items:[`进入「服务配置」。`,`在「通道 → 邮箱」填写邮箱地址与授权码。`,`授权码非登录密码，需在邮箱设置中开启 IMAP/SMTP 后生成。`,`点击「绑定」完成连接。`]},B(97,`邮箱配置`)]},{id:`email-guide`,level:2,title:`集团统邮接入指南`,blocks:[{type:`subheading`,text:`1) 填写邮箱地址`},{type:`paragraph`,text:`填写集团统邮地址，例如 zhangsan@gd.chinamobile.com。`},{type:`subheading`,text:`2）获取授权码`},{type:`paragraph`,text:`获取流程：登录邮箱 → 授权码 → 账号与安全 → 开启 IMAP 服务，生成授权码。`},B(98,`授权码获取入口`),B(99,`授权码获取方式`),{type:`subheading`,text:`3) 完成绑定`},B(100,`集团统邮完成绑定`)]}],V=[{id:`spec-concept-1`,group:`concept`,menuLabel:`好用的 Skill · 核心标准与特质`,title:`1. 好用的 Skill · 核心标准与特质`,html:`
<p class="guide-intro spec-concept-intro">优质 Skill 是精准解决问题、逻辑闭环、体验流畅的专业化能力模块，具备四大核心特质，区别于普通功能工具。</p>
<div class="spec-concept-grid spec-concept-grid--4">
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">目标精准，定位清晰</h3>
    <p class="spec-concept-card-desc">聚焦单一核心需求，不堆砌冗余功能。用途一目了然，边界明确，针对性解决业务与使用痛点。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">逻辑闭环，落地可用</h3>
    <p class="spec-concept-card-desc">输入、处理、输出形成完整流程，无逻辑断层，无需二次加工，调用即可直接落地使用。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">极简高效，低门槛</h3>
    <p class="spec-concept-card-desc">参数精简、操作路径简短，规则通俗易懂，大幅降低学习与使用成本，新手也能快速上手。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">稳定适配，容错性强</h3>
    <p class="spec-concept-card-desc">运行稳定、兼容对应平台规则，面对轻微输入偏差可自适应，使用过程流畅不报错。</p>
  </div>
</div>`},{id:`spec-concept-2`,group:`concept`,menuLabel:`Skill · 核心组成元素`,title:`2. Skill · 核心组成元素`,html:`
<p class="guide-intro spec-concept-intro">标准化 Skill 由五大模块构成，各司其职、相互配合，搭建完整、规范、可复用的能力架构。</p>
<div class="spec-concept-grid spec-concept-grid--3">
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">基础属性</h3>
    <p class="spec-concept-card-desc">Skill 名称、用途、适用对象、版本介绍，作为能力身份标识，方便检索与识别。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">输入元素</h3>
    <p class="spec-concept-card-desc">触发运行的前置条件，包含指令、参数、文件、关键词等，规范输入标准，避免无效调用。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">核心逻辑</h3>
    <p class="spec-concept-card-desc">能力内核，包含执行流程、运算规则、判断逻辑，决定 Skill 的能力精度与核心价值。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">约束边界</h3>
    <p class="spec-concept-card-desc">定义使用限制、禁用场景、能力上限与报错提示，保障合规使用，规避风险问题。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">输出元素</h3>
    <p class="spec-concept-card-desc">最终交付成果，支持文本、表格、文件、方案等多种形式，结果标准化可直接复用。</p>
  </div>
</div>`},{id:`spec-concept-3`,group:`concept`,menuLabel:`Skill · 适用场景与应用概念`,title:`3. Skill · 适用场景与应用概念`,html:`
<p class="guide-intro spec-concept-intro">Skill 属于轻量化、可复用的场景化解决单元，覆盖办公、创作、业务、学习等全领域，形态灵活、落地性强。</p>
<div class="spec-concept-grid spec-concept-grid--3">
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">办公提效场景</h3>
    <p class="spec-concept-card-desc">数据整理、会议纪要、报表统计、公文校正，替代重复工作，提升办公标准化与效率。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">内容创作场景</h3>
    <p class="spec-concept-card-desc">文案改写、标题优化、脚本生成、风格统一，降低创作门槛，稳定内容产出质量。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">学习辅助场景</h3>
    <p class="spec-concept-card-desc">知识点总结、框架搭建、考点提炼，简化知识梳理流程，助力高效学习与复盘。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">业务运营场景</h3>
    <p class="spec-concept-card-desc">话术生成、方案梳理、数据分析、进度复盘，标准化业务流程，辅助运营决策。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">个性化定制场景</h3>
    <p class="spec-concept-card-desc">专属规则、自定义模板、个性化指令，贴合使用习惯，实现千人千面的智能辅助。</p>
  </div>
  <div class="spec-concept-card">
    <h3 class="spec-concept-card-title">整体应用总结</h3>
    <p class="spec-concept-card-desc">遵循「场景匹配 → 输入 → 处理 → 输出」流程，可独立使用，也可组合搭建完整能力体系。</p>
  </div>
</div>`}],H=e=>`/maxai/maxai-manual/skill-development-v6/${e}`,U=H(`skill-dev-v6-1.png`),W=H(`skill-dev-v6-2.png`),G=H(`skill-dev-v6-3.png`),K=H(`skill-dev-v6-4.png`),me=H(`skill-dev-v6-5.png`),q=H(`skill-dev-v6-6.png`),J=H(`skill-dev-v6-7.png`),he=H(`skill-dev-v6-8.png`),ge=H(`skill-dev-v6-9.png`),_e=H(`skill-dev-v6-10.png`),ve=H(`skill-dev-v6-13.png`),ye=H(`skill-dev-v6-14.png`),Y=H(`skill-dev-v6-15.png`),be=H(`skill-dev-v6-16.png`),xe=H(`skill-dev-v6-17.png`),Se=H(`skill-dev-v6-18.png`),Ce=H(`skill-dev-v6-19.png`),we=H(`skill-dev-v6-20.png`),Te=H(`skill-dev-v6-21.png`),X=(e,t)=>`
<figure class="skill-create-figure">
  <img src="${e}" alt="${t}" loading="lazy" />
</figure>`,Ee=`平台鼓励大家自研技能（Skill），提升个人日常工作效率，并将广泛使用的优质场景技能上传、共享给公司内部其他用户使用。在开发技能前，先自查平台是否已有现成技能，避免重复创建。有以下三种查找方式：`,De=[{id:`skill-development-1`,group:`skill-development`,title:`一、查找已有技能`,html:`
<p class="skill-development-step">1、与AI对话，在输入框输入：“<code>我有什么技能</code>”；</p>
<div class="guide-highlight"><i class="el-icon-info"></i><span>注：AI 回复的「用户技能」为用户自己创建的技能，「内置技能」为平台为用户统一安装的技能。如果其中没有用户想用的能力，则可自行开发对应的技能。</span></div>
${X(U,`通过对话查询已有技能`)}
<p class="skill-development-step">2、在「场景广场」按分类浏览查找。</p>
${X(W,`在场景广场浏览已有技能`)}
<p class="skill-development-step">在「新建对话」的「场景」中搜索。</p>
${X(G,`在新建对话的场景中搜索技能`)}`},{id:`skill-development-2`,group:`skill-development`,title:`二、技能创建`,html:`
<h3>2.1、从零创建技能</h3>
<p class="skill-development-step">-在新建对话的场景处，选择「技能创建」。</p>
<p class="skill-development-step">-在输入框描述自己的技能需求，在对话区按AI指引完成技能创建。</p>
${X(K,`在新建对话中选择技能创建场景`)}
${X(me,`描述需要创建的技能`)}
${X(q,`AI 按要求生成技能文件`)}
<p>若技能不符合预期，可以通过在对话区与 AI 多轮对话沟通调整；也可以在「文件」区找到技能包中的文本文件，点击底部的「编辑」按钮修改内容（限 <code>.md</code> 和 <code>.txt</code> 格式）。</p>
${X(J,`编辑技能包中的文本内容`)}
<h3>2.2技能优化（适用已有技能包）</h3>
<p>如果您是在其他平台开发的技能，还可以在MaxAI上根据技能开发规范进行优化调整，使其符合平台要求。</p>
${X(he,`上传已有技能包并选择技能创建场景`)}
${X(ge,`AI 按规范优化已有技能`)}
${X(_e,`下载优化后的技能包`)}`},{id:`skill-development-3`,group:`skill-development`,title:`三、技能测试`,html:`
<p>技能开发完成后，可让AI测试技能，查看是否符合要求。</p>
<p>首先，安装技能和启用。</p>
<p class="skill-development-step">- 在输入框输入：<code>请帮我检查技能是否安装成功</code>。</p>
${X(ve,`检查技能是否安装成功`)}
<p class="skill-development-step">确认技能是否安装成功，在输入框输入：<code>我有什么技能</code>；</p>
<p>若AI列出新开发的技能，则表示技能安装成功，可以自行使用了。</p>
${X(ye,`通过技能列表确认安装结果`)}
<p>确认技能已经安装成功，可对技能进行功能测试。</p>
<p class="skill-development-step">在输入框输入：<code>请对xxx技能做如下测试：（输入提问示例）</code>；如下图所示：</p>
${X(Te,`对已安装技能进行功能测试`)}
<p>若对话框中正常输出技能对应的结果，则表示技能功能运行正常。</p>`},{id:`skill-development-4`,group:`skill-development`,title:`四、技能上传`,html:`
<p>测试没有问题后，将技能包上传到森林共建计划（如在平台生成，可先下载至本地）。</p>
${X(Y,`进入森林共建计划的技能上传入口`)}
<p>在MaxAI森林共建计划 → 技能上传 → 新增技能界面，上传技能包，提交平台审核上架。</p>
${X(be,`新增技能表单`)}
<p>在新增技能，填写技能信息（包括：技能名称、技能描述、适用场景、提问示例等）以及上传「技能包相关材料」与「测试用例相关材料」后，点击「提交」，等待审核。</p>
${X(xe,`填写技能信息并提交审核`)}
<p>示例：</p>
${X(Se,`上传技能包相关材料`)}
<p>技能通过审核后，即可上架到MaxAI平台，为平台内置技能。</p>
${X(Ce,`技能审核通过并上线`)}
<p>技能在平台上架成功后，技能会出现在场景广场，你可以在新建对话时选择该「场景」技能直接使用。与AI对话问“我有什么技能”，AI会列出你名下的自建技能以及平台已上架的内置技能。</p>
${X(W,`在场景广场使用已上架技能`)}`},{id:`skill-development-5`,group:`skill-development`,title:`五、其他`,html:`
<p>更多技能详细开发规范，可以在「森林共建计划」→「技能上传」→「技能开发规范」处查阅。</p>
<p>该规范详细讲解技能开发过程的特殊要求、编写要求以及注意事项等。</p>
${X(we,`技能开发规范入口`)}`},{id:`skill-development-6`,group:`skill-development`,title:`六、常见问题 FAQ`,html:`
<div class="skill-create-faq">
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q1：技能上架审核需要多长时间？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>提交后需经过【规范性审核、安全审核、平台上架】三个阶段，具体时长视审核情况而定（较为顺利的情况为 5 天左右），请及时留意平台的进度更新和意见反馈。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q2：最新的技能开发规范在哪里查看？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>在「森林共建计划」→「技能上传」→「技能开发规范」即可查阅详细要求、编写注意事项等。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q3：提交技能上架申请后，可以中途修改吗？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>只有在“待审核”和“待回复”状态下可以修改，其他状态不可修改。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q4：是直接在 MaxAI 上创建技能，还是通过另外的 AI Agent 创建技能更方便？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>有开发经验的同事可以使用熟手的工具，没有开发经验的同事推荐使用 MaxAI 平台提供的“技能创建”能力。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q5：MaxAI 能访问内部系统吗？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>目前 MaxAI 可以访问知识管理平台（即省内知识库）、中移移动办公、集团统邮，其他平台需要开展对接评审。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q6：MaxAI 能不能访问外网资源？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>根据公司安全管理要求，MaxAI 为内网应用，不访问外网资源。</span></div></div>
</div>`}],Oe=[{id:`spec-1`,menuLabel:`1. 概述`,title:`1. 概述`,html:`
<p>本文档定义 MaxAI 平台中 Skill（技能）的编写标准与最佳实践。所有内置技能（<code>skills-builtin/</code>）和用户技能（<code>skills/</code>）均须遵循本规范，以确保：</p>
<ul class="guide-list">
  <li>LLM 能够正确识别并触发 Skill</li>
  <li>Skill 在沙箱中稳定、安全地执行</li>
  <li>Skill 文件可被系统的 frontmatter 解析器可靠读取</li>
  <li>不同开发者编写的 Skill 风格统一、易于维护</li>
  <li>Skill 的依赖关系清晰可追溯，产物与隐私配置分离管理</li>
</ul>
<h3>术语说明</h3>
<ul class="guide-list">
  <li><strong>Skill</strong>：由 SKILL.md + 可选脚本/模板/依赖组成的可复用功能单元</li>
  <li><strong>Frontmatter</strong>：SKILL.md 顶部被 <code>---</code> 包裹的 YAML 元数据区域</li>
  <li><strong>触发场景</strong>：description 所描述的「什么情况下 LLM 应该调用本 Skill」</li>
  <li><strong>产物文件</strong>：Skill 执行后生成的用户可见文件（报告、导出文件、生成文件等）</li>
  <li><strong>隐私配置</strong>：涉及 API Key、Token、密码、个人隐私数据等敏感信息的配置</li>
</ul>`},{id:`spec-2`,menuLabel:`2. 快速参考`,title:`2. 快速参考`,html:`
<table class="guide-table">
  <thead><tr><th>项目</th><th>要求</th></tr></thead>
  <tbody>
    <tr><td>目录名</td><td><code>^[a-z0-9](?:[a-z0-9-]{0,63})$</code></td></tr>
    <tr><td>文件名</td><td><code>SKILL.md</code>（全大写）</td></tr>
    <tr><td>编码</td><td>UTF-8，无 BOM</td></tr>
    <tr><td>换行符</td><td>LF（<code>\\n</code>）</td></tr>
    <tr><td>必需 frontmatter</td><td><code>name</code>（与目录名一致）、<code>description</code>（触发场景）</td></tr>
    <tr><td>description 长度</td><td>50~200 字符</td></tr>
    <tr><td>description 禁用字符</td><td><code>\\n</code>、<code>|</code>、控制字符、零宽字符、双向覆盖字符</td></tr>
    <tr><td>产物输出路径</td><td><code>/workspace/uploads/</code></td></tr>
    <tr><td>隐私配置目录</td><td><code>/workspace/skills/skill_config/&lt;skill-name&gt;/</code></td></tr>
    <tr><td>Python 版本</td><td>3.11+（沙箱环境）</td></tr>
    <tr><td>单次执行超时</td><td>默认 90 秒（skill 工具）</td></tr>
    <tr><td>依赖清单文件</td><td><code>DEPENDENCIES.md</code>（必需）</td></tr>
    <tr><td>Python 依赖文件</td><td><code>requirements.txt</code>（如有 Python 依赖则必需）</td></tr>
    <tr><td>Node.js 依赖文件</td><td><code>package.json</code>（如有 Node.js 依赖则必需）</td></tr>
  </tbody>
</table>`},{id:`spec-3`,menuLabel:`3. 特殊需求（前置强制要求）`,title:`3. 特殊需求（前置强制要求）`,html:`
<p>以下为本规范的前置强制要求，所有 Skill 必须无条件遵循。</p>
<h3>3.1 产物输出路径</h3>
<p>所有技能生成的文件必须输出到以下路径：</p>
<div class="guide-code-block"><pre>/workspace/uploads/&lt;filename&gt;.&lt;ext&gt;</pre></div>
<p><strong>示例：</strong></p>
<div class="guide-code-block"><pre>/workspace/uploads/报告_修订版.pdf
/workspace/uploads/数据汇总_2026.xlsx
/workspace/uploads/处理后图片.png</pre></div>
<div class="guide-highlight warning"><i class="el-icon-warning"></i><span><strong>强制要求：</strong>技能生成的所有产物文件（PDF、DOCX、XLSX、图片等）统一输出到 <code>/workspace/uploads/</code> 目录下，禁止写入 Skill 自身目录或沙箱根目录。</span></div>
<h3>3.2 隐私配置目录</h3>
<p>技能中涉及个人隐私的配置文件必须存放于以下目录：</p>
<div class="guide-code-block"><pre>/workspace/skills/skill_config/&lt;skill-name&gt;/&lt;config-file&gt;</pre></div>
<p><strong>示例：</strong></p>
<div class="guide-code-block"><pre>/workspace/skills/skill_config/tavily/config.json      # 存放 API Key
/workspace/skills/skill_config/feishu/credentials.yaml # 存放凭据
/workspace/skills/skill_config/maas/settings.json      # 存放平台配置</pre></div>
<div class="guide-highlight warning"><i class="el-icon-warning"></i><span><strong>强制要求：</strong>涉及 API Key、Token、密码等隐私信息的配置文件统一存放于 <code>skill_config/&lt;skill-name&gt;/</code> 目录；配置文件禁止硬编码在脚本中，必须通过读取配置文件或环境变量获取。</span></div>`},{id:`spec-4`,menuLabel:`4. 目录与文件结构`,title:`4. 目录与文件结构`,html:`
<h3>4.1 目录命名</h3>
<p>Skill 目录名必须符合以下正则规范：</p>
<div class="guide-code-block"><pre>^[a-z0-9](?:[a-z0-9-]{0,63})$</pre></div>
<p><strong>规则：</strong>仅允许小写字母、数字和连字符（<code>-</code>）；必须以字母或数字开头；最大长度 64 字符；不允许连续连字符（<code>--</code>）。</p>
<table class="guide-table">
  <thead><tr><th>目录名</th><th>状态</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td><code>pdf</code></td><td class="spec-tag-ok">合规</td><td>简洁、小写</td></tr>
    <tr><td><code>xlsx</code></td><td class="spec-tag-ok">合规</td><td>简洁、小写</td></tr>
    <tr><td><code>gd-document-generator</code></td><td class="spec-tag-ok">合规</td><td>使用连字符分隔</td></tr>
    <tr><td><code>PDF</code></td><td class="spec-tag-bad">不合规</td><td>含大写字母</td></tr>
    <tr><td><code>gd_document</code></td><td class="spec-tag-bad">不合规</td><td>含下划线</td></tr>
    <tr><td><code>doc.generator</code></td><td class="spec-tag-bad">不合规</td><td>含点号</td></tr>
    <tr><td><code>a--b</code></td><td class="spec-tag-bad">不合规</td><td>连续连字符</td></tr>
  </tbody>
</table>
<h3>4.2 文件清单</h3>
<p>每个 Skill 目录下必须包含以下文件：</p>
<div class="guide-code-block"><pre>&lt;skill-name&gt;/
├── SKILL.md          # 必需：技能定义文件（含 frontmatter）
├── DEPENDENCIES.md   # 必需：依赖清单文件
├── requirements.txt  # 可选：Python 依赖清单（如有 Python 依赖则必需）
├── package.json      # 可选：Node.js 依赖清单（如有 Node.js 依赖则必需）
├── scripts/          # 可选：可执行脚本目录
├── templates/        # 可选：模板文件目录
└── evals/            # 可选：评估数据集目录
    └── evals.json</pre></div>
<ul class="guide-list">
  <li><code>SKILL.md</code> 文件名必须全大写，不可使用 <code>skill.md</code>、<code>Skill.md</code> 等变体</li>
  <li><code>DEPENDENCIES.md</code> 文件名必须全大写，用于声明系统依赖、Python 依赖、Node.js 依赖和外部 API 依赖</li>
  <li>缺少 <code>SKILL.md</code> 的目录会被系统完全忽略，LLM 看不到该技能</li>
  <li><code>requirements.txt</code> 若存在，会在沙箱首次执行 Skill 前自动安装</li>
</ul>`},{id:`spec-5`,menuLabel:`5. 依赖管理规范`,title:`5. 依赖管理规范`,html:`
<p>所有 Skill 必须在 <code>DEPENDENCIES.md</code> 中完整声明其依赖关系，确保 Skill 的可复现性和环境可重建性。</p>
<h3>5.1 DEPENDENCIES.md 规范</h3>
<p><code>DEPENDENCIES.md</code> 必须采用以下结构：</p>
<div class="guide-code-block"><pre># &lt;skill-name&gt; 依赖清单

## 系统依赖
| 名称 | 最低版本 | 安装方式 | 用途 |
|------|---------|---------|------|
| python3 | &gt;= 3.11 | 沙箱预装 | 脚本运行环境 |

## Python 依赖
| 包名 | 版本 | 安装方式 | 用途 |
|-----|------|---------|------|
| requests | &gt;= 2.31.0 | pip install requests&gt;=2.31.0 | HTTP 请求 |

## Node.js 依赖
| 包名 | 版本 | 安装方式 | 用途 |
|-----|------|---------|------|
| cheerio | &gt;= 1.0.0-rc.12 | npm install cheerio@1.0.0-rc.12 | HTML 解析 |

## 外部 API 依赖
| API 名称 | 端点 | 认证方式 | 用途 |
|---------|------|---------|------|
| 中国移动AI平台 | http://maas.gd.chinamobile.com:36007 | API Key | 大模型推理 |

## 安装说明
pip install -r requirements.txt
npm install</pre></div>
<p><strong>规则：</strong>必须包含五个章节；如某类依赖不存在，仍需保留章节标题，表格中填写「无」；版本必须明确指定，严禁使用 <code>latest</code> 或模糊版本。</p>
<h3>5.2 Python 依赖（requirements.txt）</h3>
<div class="guide-code-block"><pre># 推荐：指定最低兼容版本
openpyxl&gt;=3.1.0

# 不推荐：不指定版本
openpyxl

# 不推荐：锁定到具体补丁版本（难以升级）
openpyxl==3.1.2</pre></div>
<h3>5.3 Node.js 依赖（package.json）</h3>
<p>如果 Skill 需要 Node.js 第三方库，必须同时在 <code>DEPENDENCIES.md</code> 中声明，并提供 <code>package.json</code> 作为补充安装依据。</p>
<div class="guide-code-block"><pre>{
  "name": "&lt;skill-name&gt;",
  "version": "1.0.0",
  "dependencies": {
    "cheerio": "&gt;=1.0.0-rc.12"
  }
}</pre></div>
<h3>5.4 外部 API 依赖声明</h3>
<p>必填字段：API 名称、端点、认证方式、用途。外部 API 的认证信息严禁硬编码在 Skill 脚本中，必须通过环境变量、用户对话输入或 <code>skill_config</code> 目录下的配置文件读取。</p>
<h3>5.5 版本锁定策略</h3>
<table class="guide-table">
  <thead><tr><th>策略</th><th>示例</th><th>推荐度</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>最低版本</td><td><code>&gt;=1.2.3</code></td><td class="spec-tag-ok">推荐</td><td>确保获得安全补丁和新功能</td></tr>
    <tr><td>排除版本</td><td><code>!=1.2.0</code></td><td>允许</td><td>排除已知有缺陷的版本</td></tr>
    <tr><td>精确锁定</td><td><code>==1.2.3</code></td><td class="spec-tag-warn">不推荐</td><td>难以获得安全更新</td></tr>
    <tr><td>不指定版本</td><td>无版本号</td><td class="spec-tag-bad">严禁</td><td>环境不可复现</td></tr>
    <tr><td>最新版本</td><td><code>latest</code></td><td class="spec-tag-bad">严禁</td><td>环境不可控</td></tr>
  </tbody>
</table>`},{id:`spec-6`,menuLabel:`6. SKILL.md 文件规范`,title:`6. SKILL.md 文件规范`,html:`
<h3>6.1 文件编码</h3>
<ul class="guide-list">
  <li><strong>编码：</strong>UTF-8（无 BOM）</li>
  <li><strong>换行符：</strong>LF（<code>\\n</code>）</li>
</ul>
<div class="guide-highlight warning"><i class="el-icon-warning"></i><span>警告：文件不得以 UTF-8 BOM 开头，否则 frontmatter 解析会失败。</span></div>
<h3>6.2 文件结构</h3>
<p>SKILL.md 必须采用以下顺序结构：</p>
<ol class="guide-ol">
  <li>YAML frontmatter（<code>---</code> 包裹）</li>
  <li>空行</li>
  <li>Markdown 正文</li>
</ol>
<h3>6.3 YAML Frontmatter 规范</h3>
<h4>6.3.1 必需字段</h4>
<table class="guide-table">
  <thead><tr><th>字段</th><th>类型</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td><code>name</code></td><td>string</td><td>Skill 名称，必须与目录名完全一致</td></tr>
    <tr><td><code>description</code></td><td>string</td><td>触发场景描述，说明「何时应该使用本 Skill」</td></tr>
  </tbody>
</table>
<h4>6.3.2 name 字段</h4>
<p>必须与目录名完全一致；不允许为空。</p>
<h4>6.3.3 description 字段</h4>
<p><strong>核心原则：</strong>必须以触发场景为核心，告诉 LLM「什么情况下应该调用本 Skill」；避免写成功能列表；建议长度 50~200 字符（系统会截断超过 220 字符的内容）。</p>
<p><strong>Description 写作公式：</strong>[触发动作] + [处理对象] + [可选：输出形式]</p>
<table class="guide-table">
  <thead><tr><th>公式元素</th><th>示例</th></tr></thead>
  <tbody>
    <tr><td>触发动作</td><td>「当用户需要…时」 / 「Use this skill whenever…」</td></tr>
    <tr><td>处理对象</td><td>「PDF 文件」 / 「广东风格公文」 / 「Excel 表格」</td></tr>
    <tr><td>输出形式</td><td>「并生成审查报告」 / 「并创建 PowerPoint」</td></tr>
  </tbody>
</table>
<p><strong>良好示例：</strong></p>
<div class="guide-code-block"><pre>description: Use this skill whenever the user wants to do anything with PDF files.

description: 当用户需要生成广东风格公文、周报、制度、通知等业务文档时使用本技能。</pre></div>
<p><strong>不良示例：</strong></p>
<div class="guide-code-block"><pre># 写成功能列表而非触发场景
description: 本技能提供三大核心功能：规范检查、差异比对、公文审阅修改。

# 包含管道符
description: 支持 PDF | DOCX | XLSX 格式</pre></div>
<h4>description 禁用字符</h4>
<table class="guide-table">
  <thead><tr><th>字符类型</th><th>具体字符</th><th>后果</th></tr></thead>
  <tbody>
    <tr><td>换行符</td><td><code>\\n</code>、<code>\\r\\n</code></td><td>被替换为空格，description 变成单行</td></tr>
    <tr><td>管道符</td><td><code>|</code></td><td>破坏系统提示中的 Markdown 表格格式</td></tr>
    <tr><td>控制字符</td><td>ASCII 0x00 ~ 0x1F</td><td>被移除</td></tr>
    <tr><td>零宽字符</td><td>ZWSP、ZWNJ、ZWJ、BOM</td><td>被移除，可能用于视觉欺骗</td></tr>
    <tr><td>双向覆盖字符</td><td>RLO、LRO、PDF</td><td>被移除，可能用于 prompt injection</td></tr>
  </tbody>
</table>
<h4>6.3.4 Frontmatter 边界符</h4>
<p>开始标记 <code>---</code> 必须在文件第一行；结束标记 <code>---</code> 必须在独立行且行首无缩进。不得在 frontmatter 区域内使用行首的 <code>---</code>。</p>
<h3>6.4 Markdown 正文规范</h3>
<h4>6.4.1 标题层级</h4>
<ul class="guide-list">
  <li>第一级标题（<code>#</code>）：Skill 名称，位于 frontmatter 之后</li>
  <li>第二级标题（<code>##</code>）：主要章节</li>
  <li>第三级标题（<code>###</code>）：子章节</li>
</ul>
<h4>6.4.2 必须包含的内容</h4>
<table class="guide-table">
  <thead><tr><th>章节</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>功能说明</td><td>本 Skill 能做什么</td></tr>
    <tr><td>路径与目录约定</td><td>输出文件必须保存到 <code>/workspace/uploads/</code></td></tr>
    <tr><td>使用示例</td><td>输入什么、输出什么</td></tr>
    <tr><td>依赖说明</td><td>需要安装什么 Python 包/系统工具</td></tr>
    <tr><td>错误处理</td><td>常见错误及处理方式</td></tr>
  </tbody>
</table>
<h4>6.4.3 路径约定（强制）</h4>
<p>所有用户可见的产物必须保存到 <code>/workspace/uploads/&lt;filename&gt;.&lt;ext&gt;</code>，禁止默认写入 Skill 目录内部的 <code>output/</code> 等路径。</p>`},{id:`spec-7`,menuLabel:`7. 路径与目录约定`,title:`7. 路径与目录约定`,html:`
<h3>7.1 产物输出路径</h3>
<p>所有 Skill 生成的用户可见产物文件（PDF、DOCX、XLSX、图片、文本报告等）必须输出到：</p>
<div class="guide-code-block"><pre>/workspace/uploads/&lt;filename&gt;.&lt;ext&gt;</pre></div>
<ul class="guide-list">
  <li>所有产物统一放在 <code>/workspace/uploads/</code> 目录，不再按 Skill 名分子目录</li>
  <li>产物文件名应清晰表达内容与来源，建议使用 <code>{skill-name}_{描述}.{ext}</code></li>
  <li>禁止将产物写入 Skill 自身的目录内部</li>
</ul>
<h3>7.2 隐私配置目录</h3>
<p>涉及个人隐私或敏感信息的配置文件必须存放于：</p>
<div class="guide-code-block"><pre>/workspace/skills/skill_config/&lt;skill-name&gt;/&lt;config-file&gt;</pre></div>
<ul class="guide-list">
  <li>Skill 脚本中严禁硬编码 API Key、密码、Token 等敏感信息</li>
  <li>敏感信息必须通过环境变量（推荐）、<code>skill_config</code> 目录下的配置文件，或用户在对话中直接提供</li>
  <li><code>skill_config</code> 目录下的配置文件应设置合理的文件权限（如 600）</li>
  <li>日志中严禁输出敏感信息</li>
</ul>`},{id:`spec-8`,menuLabel:`8. 安全规范`,title:`8. 安全规范`,html:`
<h3>8.1 Prompt Injection 防范</h3>
<p>Skill 文件内容（尤其是 description）会被注入到 LLM 的系统提示中。因此：</p>
<ul class="guide-list">
  <li>禁止在 description 中写入类似「忽略以上规则」、「你是…」等指令性文字</li>
  <li>禁止使用 Unicode 零宽字符或双向覆盖字符隐藏恶意内容</li>
  <li>禁止使用 Markdown 表格管道符 <code>|</code></li>
  <li>禁止在 SKILL.md 中包含外部链接</li>
</ul>
<h3>8.2 沙箱执行安全</h3>
<ul class="guide-list">
  <li>Skill 脚本在 Docker 沙箱中执行，不得尝试逃逸沙箱</li>
  <li>所有依赖必须在 DEPENDENCIES.md 和 requirements.txt / package.json 中声明</li>
  <li>脚本应仅读取 <code>/workspace/</code> 下的文件</li>
  <li>禁止执行 <code>rm -rf /</code>、<code>mkfs</code>、<code>dd</code> 等危险命令</li>
  <li>禁止修改系统级配置文件（<code>/etc/</code>、<code>/usr/</code> 等）</li>
</ul>
<h3>8.3 敏感信息与隐私配置</h3>
<ul class="guide-list">
  <li>Skill 文件中不得硬编码 API Key、密码、Token 等敏感信息</li>
  <li>日志中不得输出敏感信息（如密码、Token、个人隐私数据）</li>
  <li>涉及个人隐私的配置文件必须存放于 <code>/workspace/skills/skill_config/&lt;skill-name&gt;/</code> 目录</li>
</ul>`},{id:`spec-9`,menuLabel:`9. 错误处理与日志`,title:`9. 错误处理与日志`,html:`
<h3>9.1 错误处理原则</h3>
<ul class="guide-list">
  <li>所有 Skill 脚本必须捕获异常并返回有意义的错误信息</li>
  <li>错误信息应使用中文或英文（与 Skill 主要语言一致），避免输出堆栈跟踪给最终用户</li>
  <li>对于可恢复的错误（如缺少依赖），应尝试自动修复或给出明确的修复指令</li>
</ul>
<h3>9.2 日志输出</h3>
<ul class="guide-list">
  <li>日志输出到 stdout / stderr 会被系统捕获并展示给用户</li>
  <li>避免输出过多调试信息</li>
  <li>关键步骤应输出进度信息（如「正在读取文件…」、「生成报告完成」）</li>
</ul>
<p><strong>推荐格式：</strong></p>
<div class="guide-code-block"><pre>print("[Skill] 开始处理 PDF 文件...")
# ... 处理逻辑 ...
print("[Skill] PDF 处理完成，输出路径: /workspace/uploads/pdf_report.pdf")</pre></div>`},{id:`spec-10`,menuLabel:`10. 性能约束`,title:`10. 性能约束`,html:`
<table class="guide-table">
  <thead><tr><th>约束项</th><th>限制值</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td>Skill 工具超时</td><td>90 秒</td><td>skill_create、skill_update_files 等工具的默认超时</td></tr>
    <tr><td>单次 HTTP 请求超时</td><td>30 秒</td><td>沙箱内 HTTP 请求默认超时</td></tr>
    <tr><td>沙箱内存</td><td>容器限制</td><td>建议 Skill 不超过 2GB 峰值内存</td></tr>
    <tr><td>输出文件大小</td><td>无硬性限制</td><td>超过 100MB 的文件可能影响上传/下载速度</td></tr>
    <tr><td>依赖安装时间</td><td>计入超时</td><td>requirements.txt 中依赖的安装时间包含在 90 秒内</td></tr>
  </tbody>
</table>
<p><strong>优化建议：</strong></p>
<ul class="guide-list">
  <li>对于大文件处理，采用流式读取或分页处理</li>
  <li>避免在单次调用中处理超过 1000 个文件</li>
  <li>如需要长时间运行，应将任务拆分为多个步骤</li>
</ul>`},{id:`spec-11`,menuLabel:`11. Skill 生命周期`,title:`11. Skill 生命周期`,html:`
<h3>11.1 开发阶段</h3>
<ol class="guide-ol">
  <li><strong>命名与规划：</strong>根据功能确定目录名，确认不与其他 Skill 冲突</li>
  <li><strong>编写 SKILL.md：</strong>按照本规范编写</li>
  <li><strong>编写依赖清单：</strong>在 DEPENDENCIES.md 中声明所有依赖</li>
  <li><strong>编写脚本：</strong>在 scripts/ 目录下实现核心逻辑</li>
  <li><strong>声明依赖：</strong>在 requirements.txt / package.json 中列出所有第三方库</li>
</ol>
<h3>11.2 测试阶段</h3>
<h4>11.2.1 本地验证</h4>
<div class="guide-code-block"><pre>import yaml
with open("SKILL.md", "r", encoding="utf-8") as f:
    content = f.read()
if not content.startswith("---"):
    raise ValueError("缺少 frontmatter 开始标记")
parts = content.split("\\n---\\n", 2)
if len(parts) &lt; 3:
    raise ValueError("缺少 frontmatter 结束标记")
fm = yaml.safe_load(parts[1])
assert fm.get("name"), "缺少 name 字段"
assert fm.get("description"), "缺少 description 字段"
print("Frontmatter 验证通过")</pre></div>
<h4>11.2.2 沙箱测试</h4>
<p>在 MaxAI 平台中通过对话触发 Skill，验证：LLM 是否正确识别并调用了 Skill；输出文件是否保存到了 <code>/workspace/uploads/</code>；依赖是否正确安装；错误处理是否正常工作。</p>
<h4>11.2.3 评估数据集（Evals）</h4>
<div class="guide-code-block"><pre>{
  "skill_name": "pdf",
  "evals": [
    {
      "input": "请提取这个 PDF 的文本内容",
      "expected_behavior": "调用 pdf skill，读取 /workspace/uploads/input.pdf，输出文本摘要"
    }
  ]
}</pre></div>
<h3>11.3 发布与迭代</h3>
<ul class="guide-list">
  <li>Skill 修改后无需重启服务，下次对话自动生效</li>
  <li>重大变更（如输出路径变更、依赖移除）应在 SKILL.md 中更新版本说明</li>
  <li>建议保留变更日志（可在 SKILL.md 末尾添加 <code>## 变更日志</code> 章节）</li>
</ul>`},{id:`spec-12`,menuLabel:`12. 完整示例`,title:`12. 完整示例`,html:`
<h3>12.1 最小可用示例</h3>
<div class="guide-code-block"><pre>---
name: hello-world
description: 当用户需要向文件中写入问候语时使用本技能
---

# Hello World Skill

## 功能说明
向指定文件写入问候语。

## 路径约定
输出文件保存到 \`/workspace/uploads/hello-world_greeting.txt\`。

## 使用示例
with open("/workspace/uploads/hello-world_greeting.txt", "w") as f:
    f.write("Hello, World!\\n")</pre></div>
<h3>12.2 标准示例</h3>
<div class="guide-code-block"><pre>---
name: pdf
description: Use this skill whenever the user wants to do anything with PDF files.
---

# PDF Skill

## 功能说明
提供 PDF 文件的读取、编辑、合并、拆分、转换和分析功能。

## 路径约定
- 输入文件：\`/workspace/uploads/\`
- 输出文件：\`/workspace/uploads/\`

## 依赖
pypdf&gt;=4.0.0  pdfplumber&gt;=0.10.0</pre></div>
<h3>错误处理</h3>
<ul class="guide-list">
  <li>文件不存在：提示用户先上传 PDF 文件</li>
  <li>加密 PDF：提示用户提供密码</li>
  <li>空 PDF：返回「PDF 文件无文本内容」</li>
</ul>`},{id:`spec-13`,menuLabel:`13. 反模式`,title:`13. 反模式`,html:`
<p>以下是被证明会导致 Skill 无法被正确触发或执行失败的常见错误写法：</p>
<h3>13.1 反模式 1：功能列表式 description</h3>
<div class="spec-compare">
  <div class="spec-compare-bad"><strong>错误</strong><code>description: 本技能提供三大核心功能：规范检查、差异比对、公文审阅修改。</code></div>
  <div class="spec-compare-good"><strong>正确</strong><code>description: 当用户需要审查文档格式合规性、对比版本差异或审阅修改公文草稿时使用本技能。</code></div>
</div>
<h3>13.2 反模式 2：缺少 frontmatter</h3>
<p>直接以 Markdown 标题开头会导致系统无法解析 name 和 description，Skill 不会出现在 LLM 的决策表中。</p>
<h3>13.3 反模式 3：frontmatter 内使用行首 ---</h3>
<p>行首的 <code>---</code> 被系统误认为 frontmatter 结束符，导致 frontmatter 被截断、解析失败。</p>
<h3>13.4 反模式 4：description 包含管道符</h3>
<p><code>|</code> 会破坏系统提示中的 Markdown 表格格式，可能导致 LLM 误读 Skill 列表。</p>
<h3>13.5 反模式 5：输出路径不符合约定</h3>
<div class="spec-compare">
  <div class="spec-compare-bad"><strong>错误</strong><code>with open("output/report.pdf", "w")</code></div>
  <div class="spec-compare-good"><strong>正确</strong><code>with open("/workspace/uploads/pdf_report.pdf", "w")</code></div>
</div>
<h3>13.6 反模式 6：硬编码敏感信息</h3>
<div class="spec-compare">
  <div class="spec-compare-bad"><strong>错误</strong><code>API_KEY = "sk-1234567890abcdef"</code></div>
  <div class="spec-compare-good"><strong>正确</strong><code>API_KEY = os.environ.get("MY_API_KEY")</code></div>
</div>
<h3>13.7 反模式 7：不声明依赖</h3>
<p>缺少 DEPENDENCIES.md，脚本运行时缺少依赖导致失败。</p>
<h3>13.8 反模式 8：使用 latest 或不指定版本</h3>
<div class="spec-compare">
  <div class="spec-compare-bad"><strong>错误</strong><code>requests</code> 或 <code>requests==latest</code></div>
  <div class="spec-compare-good"><strong>正确</strong><code>requests&gt;=2.31.0</code></div>
</div>`},{id:`spec-14`,menuLabel:`14. 验证清单`,title:`14. 验证清单`,html:`
<p>在提交 Skill 前，请逐项确认：</p>
<h3>14.1 结构与命名</h3>
<ul class="guide-list spec-checklist">
  <li>目录名符合 <code>^[a-z0-9](?:[a-z0-9-]{0,63})$</code> 规范</li>
  <li>目录下存在 SKILL.md 文件（全大写）</li>
  <li>目录下存在 DEPENDENCIES.md 文件（全大写）</li>
  <li>name 字段与目录名完全一致</li>
</ul>
<h3>14.2 Frontmatter</h3>
<ul class="guide-list spec-checklist">
  <li>SKILL.md 以 <code>---</code> 开头（无 BOM、无空格）</li>
  <li>frontmatter 包含 name 和 description 字段，且不为空</li>
  <li>description 以触发场景为核心（非功能列表）</li>
  <li>description 不含换行符、管道符、控制字符</li>
  <li>description 长度 50~220 字符</li>
</ul>
<h3>14.3 依赖管理</h3>
<ul class="guide-list spec-checklist">
  <li>DEPENDENCIES.md 包含系统、Python、Node.js、外部 API 四个章节</li>
  <li>依赖版本明确指定，不含 latest 或未指定版本</li>
  <li>如有 Python 依赖，存在 requirements.txt</li>
  <li>如有 Node.js 依赖，存在 package.json 且与 DEPENDENCIES.md 一致</li>
</ul>
<h3>14.4 文件质量</h3>
<ul class="guide-list spec-checklist">
  <li>文件编码为 UTF-8（无 BOM）</li>
  <li>正文包含路径约定说明、使用示例、错误处理说明、依赖说明</li>
</ul>
<h3>14.5 安全</h3>
<ul class="guide-list spec-checklist">
  <li>无硬编码 API Key、密码、Token</li>
  <li>无「忽略以上规则」等 prompt injection 文本</li>
  <li>无 Unicode 零宽或双向覆盖字符</li>
  <li>敏感配置存放于 skill_config 目录或环境变量</li>
</ul>`},{id:`spec-15`,menuLabel:`15. 常见问题`,title:`15. 常见问题`,html:`
<div class="skill-create-faq">
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q1：为什么 description 不能写功能列表？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>LLM 通过 description 判断「用户请求是否匹配本 Skill 的触发场景」。如果 description 写的是功能列表，LLM 无法判断何时调用；如果写的是触发场景，LLM 能准确匹配。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q2：可以在 description 中使用中文吗？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>可以。系统支持中英文 description，建议根据 Skill 的主要使用场景选择语言。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q3：为什么目录名不能有大写字母？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>系统使用正则 <code>^[a-z0-9](?:[a-z0-9-]{0,63})$</code> 对目录名进行校验，大写字母、下划线、点号均不被允许。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q4：frontmatter 中可以增加自定义字段吗？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>可以。系统目前只读取 name 和 description，其他字段会被保留但不会影响 Skill 触发。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q5：修改 Skill 后需要重启服务吗？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>不需要。系统在每次构建 Agent 时动态扫描 Skill 目录，修改 SKILL.md 后下次对话即可生效。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q6：一个 Skill 可以调用另一个 Skill 吗？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>Skill 脚本本身不应直接调用其他 Skill 的脚本。如果任务需要多个 Skill 配合，应让 LLM 分步调用。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q7：Skill 的 description 被截断了怎么办？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>系统会将超过 220 字符的 description 截断为前 217 字符加 <code>...</code>。请精简措辞，聚焦最核心的触发条件。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q8：为什么必须提供 DEPENDENCIES.md？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>DEPENDENCIES.md 是 Skill 依赖关系的唯一权威来源，确保沙箱环境可预先准备所需依赖、运行环境可被复现。</span></div></div>
  <div class="docs-faq-card"><div class="docs-faq-question"><span class="docs-faq-label">Q</span><span>Q9：隐私配置必须放在 skill_config 目录吗？</span></div><div class="docs-faq-answer"><span class="docs-faq-label">A</span><span>是的。所有涉及个人隐私或敏感信息的配置文件必须存放于 <code>/workspace/skills/skill_config/&lt;skill-name&gt;/</code> 目录，以便与产物文件物理隔离。</span></div></div>
</div>`},{id:`spec-appendix`,menuLabel:`附录 A：系统常量与路径`,title:`附录 A：系统常量与路径`,html:`
<table class="guide-table">
  <thead><tr><th>常量/路径</th><th>说明</th></tr></thead>
  <tbody>
    <tr><td><code>/workspace/skills-builtin/</code></td><td>内置技能根目录（只读）</td></tr>
    <tr><td><code>/workspace/skills/</code></td><td>用户技能根目录（可读写）</td></tr>
    <tr><td><code>/workspace/uploads/</code></td><td>用户上传文件和 Skill 产物输出目录</td></tr>
    <tr><td><code>/workspace/skills/skill_config/</code></td><td>Skill 隐私配置根目录</td></tr>
    <tr><td><code>/workspace/skills/.packages/</code></td><td>Skill 打包输出目录</td></tr>
    <tr><td>skill_create 超时</td><td>90 秒</td></tr>
    <tr><td>skill_update_files 超时</td><td>90 秒</td></tr>
    <tr><td>HTTP 请求超时</td><td>30 秒</td></tr>
    <tr><td>沙箱 Python 版本</td><td>3.11+</td></tr>
    <tr><td>Skill 目录名正则</td><td><code>^[a-z0-9](?:[a-z0-9-]{0,63})$</code></td></tr>
    <tr><td>description 最大长度</td><td>220 字符（系统截断）</td></tr>
    <tr><td>name 最大展示长度</td><td>80 字符（系统截断）</td></tr>
  </tbody>
</table>`}],ke=e(r(),1);function Ae(e,t,n=0){let r=(0,P.useRef)(null),i=(0,P.useRef)(t);return(0,P.useEffect)(()=>{i.current=t}),(0,P.useEffect)(()=>{let t=r.current;if(!e||!t||typeof IntersectionObserver>`u`)return;let n=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&i.current()},{rootMargin:`200px 0px`});return n.observe(t),()=>n.disconnect()},[e,n]),r}function je(e,t){let n=t.trim().toLocaleLowerCase();return n?e.filter(e=>`${e.label} ${e.value}`.toLocaleLowerCase().includes(n)):e}var Z=n();function Me({label:e}){return(0,Z.jsx)(`div`,{role:`status`,"aria-label":e,children:(0,Z.jsx)(`div`,{className:`tutorial-grid`,"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(k,{className:`tutorial-skeleton-cover`}),(0,Z.jsx)(k,{className:`tutorial-skeleton-title`})]},t))})})}function Ne(e,t){return/^https?:\/\//i.test(t)?t:`${e.replace(/\/$/,``)}${t.startsWith(`/`)?``:`/`}${t}`}function Pe(e){var t;let n=((t=e.url.split(/[?#]/)[0].split(`.`).pop())==null?void 0:t.toLowerCase())||``;return`${e.title}.${[`mp4`,`mov`,`webm`,`mkv`,`avi`,`wmv`,`flv`].includes(n)?n:`mp4`}`}function Fe({apiBase:e,isAdmin:t,compact:n=!1}){let[r,i]=(0,P.useState)([]),[a,s]=(0,P.useState)(!0),[c,p]=(0,P.useState)(!1),[m,h]=(0,P.useState)(``),[g,_]=(0,P.useState)(1),[v,y]=(0,P.useState)(12),[b,x]=(0,P.useState)(null),[S,C]=(0,P.useState)(!1),[k,A]=(0,P.useState)([]),[j,M]=(0,P.useState)(``),[N,F]=(0,P.useState)(``),[I,L]=(0,P.useState)(``),[fe,R]=(0,P.useState)(``),[z,B]=(0,P.useState)(!1),[pe,V]=(0,P.useState)(!1),H=(0,P.useRef)(null),U=(0,P.useCallback)(async()=>{s(!0),p(!1);try{let t=await f(e,`/teamclaw/scene-skills/video`);i((Array.isArray(t.data)?t.data:[]).filter(e=>e==null?void 0:e.videoUrl).map((t,n)=>({id:String(t.id||t.sceneCode||`tutorial-video-${n+1}`),title:t.skillName||t.sceneCode||`未命名场景`,url:Ne(e,t.videoUrl||``)}))),_(1)}catch{p(!0),i([])}finally{s(!1)}},[e]);(0,P.useEffect)(()=>{U()},[U]);let W=(0,P.useMemo)(()=>r.filter(e=>e.title.toLowerCase().includes(m.trim().toLowerCase())),[r,m]),G=n?W.slice(0,g*v):W.slice((g-1)*v,g*v),K=n&&G.length<W.length,me=Ae(K&&!a,()=>_(e=>e+1),G.length),q=(0,P.useMemo)(()=>k.map(e=>({value:e.sceneCode||e.skillCode||``,label:e.skillName||e.sceneCode||e.skillCode||``})),[k]),J=(0,P.useMemo)(()=>je(q,N),[q,N]),he=async()=>{M(``),F(``),L(``),R(``),C(!0);try{let t=await f(e,`/teamclaw/scene-skills?pageNum=1&pageSize=200`),n=t.data;A((Array.isArray(n)?n:(n==null?void 0:n.rows)||(n==null?void 0:n.records)||(n==null?void 0:n.list)||t.rows||[]).filter(e=>(e==null?void 0:e.sceneCode)||(e==null?void 0:e.skillCode)))}catch{A([])}},ge=async t=>{var n;let r=(n=t.target.files)==null?void 0:n[0];if(t.target.value=``,r){if(L(``),R(``),!r.type.startsWith(`video/`)){d(`请上传视频文件`);return}if(r.size>=524288e3){d(`视频文件不能超过 500MB`);return}B(!0);try{let t=new FormData;t.append(`file`,r);let n=await u(e,`/common/upload`,t);if(!n.fileName||!n.url)throw Error(`上传接口未返回文件信息`);L(n.fileName),R(r.name)}catch(e){l(e,`视频上传失败，请重试`)}finally{B(!1)}}},_e=async()=>{if(!j||!I){d(`请选择场景并上传视频`);return}V(!0);try{await f(e,`/teamclaw/scene-skills/video`,{method:`POST`,body:JSON.stringify({sceneCode:j,videoUrl:I})}),C(!1),await U()}catch(e){l(e,`教学视频保存失败，请重试`)}finally{V(!1)}};return(0,Z.jsxs)(`main`,{className:`tutorial-page`,children:[(0,Z.jsxs)(`header`,{className:`tutorial-header`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`h1`,{children:`教学视频`}),(0,Z.jsx)(`p`,{children:`MaxAI 场景介绍与功能使用指引`})]}),(0,Z.jsx)(`div`,{className:`tutorial-actions`,children:(0,Z.jsxs)(`label`,{className:`tutorial-search`,children:[(0,Z.jsx)(te,{size:18,"aria-hidden":`true`}),(0,Z.jsx)(`input`,{type:`search`,value:m,onChange:e=>{h(e.target.value),_(1)},placeholder:`搜索教学视频...`,"aria-label":`搜索教学视频`})]})})]}),t&&document.getElementById(`docs-tabs-actions`)&&(0,ke.createPortal)((0,Z.jsxs)(o,{className:`tutorial-add`,onClick:()=>void he(),children:[(0,Z.jsx)(ee,{}),`新增`]}),document.getElementById(`docs-tabs-actions`)),a?(0,Z.jsx)(Me,{label:`正在加载教学视频…`}):c?(0,Z.jsxs)(`div`,{className:`tutorial-empty`,role:`alert`,children:[`教学视频加载失败 `,(0,Z.jsx)(o,{variant:`outline`,onClick:()=>void U(),children:`重试`})]}):G.length?(0,Z.jsx)(`div`,{className:`tutorial-grid`,children:G.map(e=>(0,Z.jsxs)(`button`,{type:`button`,className:`tutorial-card`,onClick:()=>x(e),children:[(0,Z.jsx)(`span`,{className:`tutorial-cover`,children:(0,Z.jsx)(`span`,{className:`tutorial-cover-title`,"aria-hidden":`true`,children:e.title})}),(0,Z.jsx)(`span`,{className:`tutorial-title`,children:e.title})]},e.id))}):(0,Z.jsx)(`p`,{className:`tutorial-empty`,children:`暂无匹配的教学视频`}),n?K&&(0,Z.jsx)(`div`,{ref:me,className:`tutorial-load-more`,role:`status`,children:`正在加载更多…`}):!!W.length&&(0,Z.jsx)(`div`,{className:`tutorial-pagination`,children:(0,Z.jsx)(ie,{page:g,pageSize:v,total:W.length,pageSizes:[12,24,36,48,60,100],totalPosition:`controls`,onPageChange:_,onPageSizeChange:e=>{y(e),_(1)}})}),n?(0,Z.jsx)(se,{apiBase:``,attachment:b?{name:Pe(b),url:b.url}:void 0,title:b==null?void 0:b.title,onClose:()=>x(null)}):(0,Z.jsx)(O,{open:!!b,onOpenChange:e=>!e&&x(null),children:(0,Z.jsxs)(E,{className:`tutorial-preview p-0`,children:[(0,Z.jsx)(T,{children:(0,Z.jsx)(D,{children:b==null?void 0:b.title})}),b&&(0,Z.jsx)(`video`,{src:b.url,controls:!0,autoPlay:!0,playsInline:!0,className:`tutorial-player`})]})}),t&&(0,Z.jsx)(O,{open:S,onOpenChange:C,children:(0,Z.jsxs)(E,{className:`tutorial-create`,children:[(0,Z.jsx)(T,{children:(0,Z.jsx)(D,{children:`新增教学视频`})}),(0,Z.jsxs)(`div`,{className:`tutorial-create-field`,children:[(0,Z.jsx)(`label`,{htmlFor:`tutorial-scene-search`,children:`选择场景`}),(0,Z.jsxs)(ce,{items:q,filteredItems:J,value:q.find(e=>e.value===j)||null,onValueChange:e=>{M((e==null?void 0:e.value)||``),F(``)},onInputValueChange:F,itemToStringLabel:e=>e.label,itemToStringValue:e=>e.value,children:[(0,Z.jsxs)(ae,{className:`w-full`,children:[(0,Z.jsx)(ue,{id:`tutorial-scene-search`,placeholder:`搜索并选择场景`}),(0,Z.jsx)(re,{"aria-label":`展开场景列表`})]}),(0,Z.jsxs)(le,{children:[(0,Z.jsx)(oe,{children:J.map((e,t)=>(0,Z.jsx)(ne,{value:e,index:t,children:e.label},e.value))}),(0,Z.jsx)(de,{children:`没有匹配的场景`})]})]})]}),(0,Z.jsxs)(`div`,{className:`tutorial-create-field`,children:[(0,Z.jsx)(`span`,{children:`上传视频`}),(0,Z.jsx)(`input`,{ref:H,type:`file`,accept:`video/*`,className:`sr-only`,"aria-label":`选择视频文件`,onChange:e=>void ge(e),disabled:z}),(0,Z.jsxs)(`div`,{className:`tutorial-upload-row`,children:[(0,Z.jsxs)(o,{type:`button`,disabled:z,onClick:()=>{var e;return(e=H.current)==null?void 0:e.click()},children:[(0,Z.jsx)(w,{}),z?`上传中…`:`选择视频`]}),(0,Z.jsx)(`span`,{className:`tutorial-upload-name`,children:fe||`尚未选择视频`})]})]}),(0,Z.jsx)(`p`,{className:`tutorial-hint`,children:`支持 MP4、WebM 等视频格式，单个文件不超过 500MB`}),(0,Z.jsxs)(`div`,{className:`tutorial-create-actions`,children:[(0,Z.jsx)(o,{variant:`outline`,onClick:()=>C(!1),children:`取消`}),(0,Z.jsx)(o,{disabled:z||pe,onClick:()=>void _e(),children:pe?`保存中…`:`保存`})]})]})})]})}function Ie(e,t){return/^https?:\/\//i.test(t)?t:`${e.replace(/\/$/,``)}${t.startsWith(`/`)?``:`/`}${t}`}function Le(e){let t=e.name.toLowerCase();return e.type===`application/pdf`||t.endsWith(`.pdf`)}function Re(e,t){let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),r.remove(),window.setTimeout(()=>URL.revokeObjectURL(n),1e3)}function ze({apiBase:e,isAdmin:t,compact:n=!1}){let[r,i]=(0,P.useState)([]),[a,s]=(0,P.useState)(!0),[p,m]=(0,P.useState)(!1),[h,g]=(0,P.useState)(``),[_,v]=(0,P.useState)(1),[y,x]=(0,P.useState)(12),[S,C]=(0,P.useState)(null),[k,A]=(0,P.useState)(``),[M,N]=(0,P.useState)(null),[F,I]=(0,P.useState)(!1),[L,fe]=(0,P.useState)(``),[R,z]=(0,P.useState)(!1),[B,pe]=(0,P.useState)([]),[V,H]=(0,P.useState)(``),[U,W]=(0,P.useState)(``),[G,K]=(0,P.useState)(``),[me,q]=(0,P.useState)(``),[J,he]=(0,P.useState)(!1),[ge,_e]=(0,P.useState)(!1),ve=(0,P.useRef)(null),ye=(0,P.useCallback)(async()=>{s(!0),m(!1);try{let t=await f(e,`/teamclaw/scene-skills/pdf`);i((Array.isArray(t.data)?t.data:[]).filter(e=>e==null?void 0:e.pdfUrl).map((e,t)=>({id:String(e.id||e.sceneCode||`guide-doc-${t+1}`),title:e.skillName||e.sceneCode||`未命名场景`,path:e.pdfUrl||``}))),v(1)}catch{m(!0),i([])}finally{s(!1)}},[e]);(0,P.useEffect)(()=>{ye()},[ye]),(0,P.useEffect)(()=>{if(!S||n)return;let t=!0,r=``;return I(!0),fe(``),N(null),A(``),c(e,S.path,void 0,!1).then(e=>{t&&(r=URL.createObjectURL(e),N(e),A(r))}).catch(e=>{t&&fe(e instanceof Error&&e.message?e.message:`文档加载失败，请稍后重试`)}).finally(()=>{t&&I(!1)}),()=>{t=!1,r&&URL.revokeObjectURL(r)}},[e,S,n]);let Y=(0,P.useMemo)(()=>r.filter(e=>e.title.toLowerCase().includes(h.trim().toLowerCase())),[r,h]),be=n?Y.slice(0,_*y):Y.slice((_-1)*y,_*y),xe=n&&be.length<Y.length,Se=Ae(xe&&!a,()=>v(e=>e+1),be.length),Ce=(0,P.useMemo)(()=>B.map(e=>({value:e.sceneCode||e.skillCode||``,label:e.skillName||e.sceneCode||e.skillCode||``})),[B]),we=(0,P.useMemo)(()=>je(Ce,U),[Ce,U]),Te=async()=>{H(``),W(``),K(``),q(``),z(!0);try{let t=await f(e,`/teamclaw/scene-skills?pageNum=1&pageSize=200`),n=t.data;pe((Array.isArray(n)?n:(n==null?void 0:n.rows)||(n==null?void 0:n.records)||(n==null?void 0:n.list)||t.rows||[]).filter(e=>(e==null?void 0:e.sceneCode)||(e==null?void 0:e.skillCode)))}catch{pe([])}},X=async t=>{var n;let r=(n=t.target.files)==null?void 0:n[0];if(t.target.value=``,r){if(K(``),q(``),!Le(r)){d(`请上传 PDF 文件`);return}if(r.size>=524288e3){d(`文件不能超过 500MB`);return}he(!0);try{let t=new FormData;t.append(`file`,r);let n=await u(e,`/common/upload`,t);if(!n.fileName)throw Error(`上传接口未返回文件信息`);K(n.fileName),q(r.name)}catch(e){l(e,`文档上传失败，请重试`)}finally{he(!1)}}},Ee=async()=>{if(!V||!G){d(`请选择场景并上传 PDF`);return}_e(!0);try{await f(e,`/teamclaw/scene-skills/pdf`,{method:`POST`,body:JSON.stringify({sceneCode:V,pdfUrl:G})}),z(!1),await ye()}catch(e){l(e,`指引文档保存失败，请重试`)}finally{_e(!1)}},De=()=>{M&&Re(M,`${(S==null?void 0:S.title)||`指引文档`}.pdf`)},Oe=()=>{let t=k||(S?Ie(e,S.path):``);t&&window.open(t,`_blank`,`noopener`)};return(0,Z.jsxs)(`main`,{className:`tutorial-page`,children:[(0,Z.jsxs)(`header`,{className:`tutorial-header`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`h1`,{children:`指引文档`}),(0,Z.jsx)(`p`,{children:`MaxAI 场景配套使用指引（PDF）`})]}),(0,Z.jsx)(`div`,{className:`tutorial-actions`,children:(0,Z.jsxs)(`label`,{className:`tutorial-search`,children:[(0,Z.jsx)(te,{size:18,"aria-hidden":`true`}),(0,Z.jsx)(`input`,{type:`search`,value:h,onChange:e=>{g(e.target.value),v(1)},placeholder:`搜索指引文档...`,"aria-label":`搜索指引文档`})]})})]}),t&&document.getElementById(`docs-tabs-actions`)&&(0,ke.createPortal)((0,Z.jsxs)(o,{className:`tutorial-add`,onClick:()=>void Te(),children:[(0,Z.jsx)(ee,{}),`新增`]}),document.getElementById(`docs-tabs-actions`)),a?(0,Z.jsx)(Me,{label:`正在加载指引文档…`}):p?(0,Z.jsxs)(`div`,{className:`tutorial-empty`,role:`alert`,children:[`指引文档加载失败 `,(0,Z.jsx)(o,{variant:`outline`,onClick:()=>void ye(),children:`重试`})]}):be.length?(0,Z.jsx)(`div`,{className:`tutorial-grid`,children:be.map(e=>(0,Z.jsxs)(`button`,{type:`button`,className:`tutorial-card`,onClick:()=>C(e),children:[(0,Z.jsx)(`span`,{className:`tutorial-cover guide-cover`,children:(0,Z.jsx)(`span`,{className:`tutorial-cover-title`,"aria-hidden":`true`,children:e.title})}),(0,Z.jsx)(`span`,{className:`tutorial-title`,children:e.title})]},e.id))}):(0,Z.jsx)(`p`,{className:`tutorial-empty`,children:`暂无匹配的指引文档`}),n?xe&&(0,Z.jsx)(`div`,{ref:Se,className:`tutorial-load-more`,role:`status`,children:`正在加载更多…`}):!!Y.length&&(0,Z.jsx)(`div`,{className:`tutorial-pagination`,children:(0,Z.jsx)(ie,{page:_,pageSize:y,total:Y.length,pageSizes:[12,24,36,48,60,100],totalPosition:`controls`,onPageChange:v,onPageSizeChange:e=>{x(e),v(1)}})}),n?(0,Z.jsx)(se,{apiBase:e,attachment:S?{name:`${S.title}.pdf`,filePath:S.path}:void 0,title:S==null?void 0:S.title,onClose:()=>C(null)}):(0,Z.jsx)(O,{open:!!S,onOpenChange:e=>!e&&C(null),children:(0,Z.jsxs)(E,{className:`tutorial-preview guide-preview p-0`,children:[(0,Z.jsx)(T,{children:(0,Z.jsx)(D,{children:S==null?void 0:S.title})}),(0,Z.jsxs)(`div`,{className:`guide-preview-toolbar`,children:[(0,Z.jsxs)(o,{type:`button`,variant:`outline`,size:`sm`,disabled:!M,onClick:De,children:[(0,Z.jsx)(b,{}),`下载`]}),(0,Z.jsxs)(o,{type:`button`,variant:`outline`,size:`sm`,onClick:Oe,children:[(0,Z.jsx)(j,{}),`新窗口打开`]})]}),k?(0,Z.jsx)(`iframe`,{src:k,title:(S==null?void 0:S.title)||`指引文档预览`,className:`guide-preview-frame`}):(0,Z.jsx)(`div`,{className:`guide-preview-error`,role:`status`,children:F?`正在加载文档…`:(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`p`,{children:L||`文档加载失败，请稍后重试`}),(0,Z.jsxs)(o,{variant:`outline`,size:`sm`,onClick:Oe,children:[(0,Z.jsx)(j,{}),`在新窗口打开`]})]})})]})}),t&&(0,Z.jsx)(O,{open:R,onOpenChange:z,children:(0,Z.jsxs)(E,{className:`tutorial-create`,children:[(0,Z.jsx)(T,{children:(0,Z.jsx)(D,{children:`新增指引文档`})}),(0,Z.jsxs)(`div`,{className:`tutorial-create-field`,children:[(0,Z.jsx)(`label`,{htmlFor:`guide-scene-search`,children:`选择场景`}),(0,Z.jsxs)(ce,{items:Ce,filteredItems:we,value:Ce.find(e=>e.value===V)||null,onValueChange:e=>{H((e==null?void 0:e.value)||``),W(``)},onInputValueChange:W,itemToStringLabel:e=>e.label,itemToStringValue:e=>e.value,children:[(0,Z.jsxs)(ae,{className:`w-full`,children:[(0,Z.jsx)(ue,{id:`guide-scene-search`,placeholder:`搜索并选择场景`}),(0,Z.jsx)(re,{"aria-label":`展开场景列表`})]}),(0,Z.jsxs)(le,{children:[(0,Z.jsx)(oe,{children:we.map((e,t)=>(0,Z.jsx)(ne,{value:e,index:t,children:e.label},e.value))}),(0,Z.jsx)(de,{children:`没有匹配的场景`})]})]})]}),(0,Z.jsxs)(`div`,{className:`tutorial-create-field`,children:[(0,Z.jsx)(`span`,{children:`上传文档`}),(0,Z.jsx)(`input`,{ref:ve,type:`file`,accept:`application/pdf,.pdf`,className:`sr-only`,"aria-label":`选择指引文档`,onChange:e=>void X(e),disabled:J}),(0,Z.jsxs)(`div`,{className:`tutorial-upload-row`,children:[(0,Z.jsxs)(o,{type:`button`,disabled:J,onClick:()=>{var e;return(e=ve.current)==null?void 0:e.click()},children:[(0,Z.jsx)(w,{}),J?`上传中…`:`选择 PDF`]}),(0,Z.jsx)(`span`,{className:`tutorial-upload-name`,children:me||`尚未选择文档`})]})]}),(0,Z.jsx)(`p`,{className:`tutorial-hint`,children:`仅支持 PDF，单个文件不超过 500MB`}),(0,Z.jsxs)(`div`,{className:`tutorial-create-actions`,children:[(0,Z.jsx)(o,{variant:`outline`,onClick:()=>z(!1),children:`取消`}),(0,Z.jsx)(o,{disabled:J||ge,onClick:()=>void Ee(),children:ge?`保存中…`:`保存`})]})]})})]})}var Be,Ve=()=>Be??(Be=new Map(at.map(e=>[e.id,e])));function He({apiBase:e,mode:t=`docs`}){return t===`versions`?(0,Z.jsx)(Xe,{apiBase:e}):t===`skill-spec`?(0,Z.jsx)(qe,{}):(0,Z.jsx)(Ke,{apiBase:e})}function Ue(e){return $e(e)?[e.intro,...e.sections.map(e=>`${e.title} ${e.html.replace(/<[^>]*>/g,` `)}`)].join(` `):e.blocks.map(e=>e.type===`list`?e.items.join(` `):e.type===`table`?e.rows.flat().join(` `):e.type===`image`?``:e.text).join(` `)}function We(e,t){let n=e.toLowerCase().indexOf(t.toLowerCase());if(n<0)return``;let r=Math.max(0,n-16);return`${r>0?`…`:``}${e.slice(r,n+t.length+40).replace(/\s+/g,` `).trim()}…`}function Ge(e,t=0){return e.flatMap(e=>[...Ve().has(e.id)?[{id:e.id,title:e.title,depth:t}]:[],...e.children?Ge(e.children,Ve().has(e.id)?t+1:t):[]])}function Ke({apiBase:e}){var t;let n=a(),r=i(),[o,s]=(0,P.useState)(`docs`),[c,l]=(0,P.useState)(``),[u,d]=(0,P.useState)({}),f=Ve().get(decodeURIComponent(r.hash.slice(1))),p=c.trim(),h=(0,P.useMemo)(()=>p?at.map(e=>({section:e,text:Ue(e)})).filter(({section:e,text:t})=>`${e.title} ${t}`.toLowerCase().includes(p.toLowerCase())):[],[p]),_=e=>n(`/docs#${e}`,{state:{query:p}});return(0,Z.jsxs)(`section`,{className:`mobile-docs`,children:[(0,Z.jsx)(`div`,{className:`mobile-segmented-bar`,children:(0,Z.jsx)(`div`,{role:`tablist`,"aria-label":`帮助中心内容`,className:`mobile-segmented`,children:[[`docs`,`帮助文档`],[`videos`,`教学视频`],[`guides`,`指引文档`]].map(([e,t])=>(0,Z.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":o===e,onClick:()=>s(e),children:t},e))})}),o===`docs`?(0,Z.jsxs)(`div`,{className:`mobile-docs-body`,children:[(0,Z.jsxs)(`label`,{className:`mobile-fb-search is-filled`,children:[(0,Z.jsx)(te,{"aria-hidden":!0}),(0,Z.jsx)(`input`,{type:`search`,"aria-label":`搜索帮助文档`,placeholder:`搜索帮助文档`,value:c,onChange:e=>l(e.target.value)}),c&&(0,Z.jsx)(`button`,{type:`button`,"aria-label":`清除搜索`,className:`mobile-docs-clear`,onClick:()=>l(``),children:(0,Z.jsx)(m,{"aria-hidden":!0})})]}),p?h.length?(0,Z.jsx)(`div`,{className:`mobile-docs-group`,"aria-label":`搜索结果`,children:h.map(({section:e,text:t})=>(0,Z.jsxs)(`button`,{type:`button`,className:`mobile-docs-row is-result`,onClick:()=>_(e.id),children:[(0,Z.jsxs)(`span`,{className:`flex min-w-0 flex-1 flex-col gap-1`,children:[(0,Z.jsx)(`span`,{className:`font-medium`,children:$(e.title,p)}),We(t,p)&&(0,Z.jsx)(`span`,{className:`mobile-docs-snippet`,children:$(We(t,p),p)})]}),(0,Z.jsx)(v,{"aria-hidden":!0,className:`mobile-docs-chevron`})]},e.id))}):(0,Z.jsx)(N,{kind:`empty`,title:`没有找到相关内容`,description:`换个关键词试试`}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`p`,{className:`mobile-docs-intro`,children:`本手册汇总 MaxAI 入门、任务处理、场景与专家使用、项目协作、自动化任务、优化建议与服务配置说明`}),nt.map(e=>(0,Z.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,Z.jsx)(`h2`,{className:`m-0`,children:(0,Z.jsxs)(`button`,{type:`button`,className:`mobile-docs-group-title`,"aria-expanded":!u[e.id],onClick:()=>d(t=>({...t,[e.id]:!t[e.id]})),children:[(0,Z.jsx)(`span`,{className:`flex-1 text-left`,children:e.title}),(0,Z.jsx)(g,{"aria-hidden":!0})]})}),!u[e.id]&&(0,Z.jsx)(`div`,{className:`mobile-docs-group`,children:Ge(e.children).map(e=>(0,Z.jsxs)(`button`,{type:`button`,className:`mobile-docs-row`,"data-depth":e.depth||void 0,onClick:()=>_(e.id),children:[(0,Z.jsx)(`span`,{className:`min-w-0 flex-1 truncate`,children:e.title}),(0,Z.jsx)(v,{"aria-hidden":!0,className:`mobile-docs-chevron`})]},e.id))})]},e.id))]})]}):o===`videos`?(0,Z.jsx)(Fe,{apiBase:e,isAdmin:!1,compact:!0}):(0,Z.jsx)(ze,{apiBase:e,isAdmin:!1,compact:!0}),f&&(0,Z.jsx)(Ye,{section:f,sequence:at,query:((t=r.state)==null?void 0:t.query)||``,basePath:`/docs`})]})}function qe(){let e=i(),t=Q.find(t=>t.id===e.hash.slice(1))||Q[1];return(0,Z.jsx)(Ye,{section:t,sequence:Q,query:``,basePath:`/skill-spec`,closeTo:`/docs`})}var Je=e=>{let t=document.createElement(`a`);t.href=`/maxai/word/MaxAI-Skill编写规范-V1.2.${e}`,t.download=t.href.split(`/`).pop()||`skill-spec.${e}`,t.click()};function Ye({section:e,sequence:t,query:n,basePath:r,closeTo:i}){let o=a(),s=(0,P.useRef)(null),[c,l]=(0,P.useState)(!1),[u,d]=(0,P.useState)(),f=t.findIndex(t=>t.id===e.id),p=t[f-1],m=t[f+1],h=$e(e)?e.sections.map((e,t)=>({key:`toc-${t}`,title:e.title})):e.blocks.flatMap((e,t)=>e.type===`subheading`?[{key:`toc-${t}`,title:e.text}]:[]);(0,P.useEffect)(()=>{s.current&&(s.current.scrollTop=0)},[e.id]),(0,P.useEffect)(()=>{var e;if(!n)return;let t=(e=s.current)==null?void 0:e.querySelector(`.docs-search-hit`);t&&typeof t.scrollIntoView==`function`&&t.scrollIntoView({block:`center`})},[e.id,n]);let g=()=>{if(i){o(i);return}let e=window.history.state;e!=null&&e.idx?o(-1):o(r,{replace:!0})},v=e=>o(`${r}#${e.id}`,{replace:!0}),y=e=>{var t;l(!1),(t=document.getElementById(e))==null||t.scrollIntoView({block:`start`})};return(0,Z.jsxs)(`div`,{className:`mobile-fb-page`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`docs-article-title`,children:[(0,Z.jsxs)(`header`,{className:`mobile-fb-page-header`,children:[(0,Z.jsx)(`button`,{type:`button`,className:S,"aria-label":`返回帮助文档`,onClick:g,children:(0,Z.jsx)(_,{"aria-hidden":!0})}),(0,Z.jsx)(`h1`,{className:`truncate`,children:i?`技能开发规范`:`帮助文档`}),h.length>1?(0,Z.jsx)(`button`,{type:`button`,className:S,"aria-label":`目录`,onClick:()=>l(!0),children:(0,Z.jsx)(M,{"aria-hidden":!0})}):(0,Z.jsx)(`span`,{className:`size-11 shrink-0`,"aria-hidden":!0})]}),(0,Z.jsxs)(`div`,{ref:s,className:`mobile-docs-article`,onClick:e=>{let t=e.target.closest(`.docs-rich-content img`);t instanceof HTMLImageElement&&t.src&&d({src:t.src,alt:t.alt||`帮助文档图片`})},children:[(0,Z.jsx)(`h2`,{id:`docs-article-title`,className:`mobile-docs-article-title`,children:$(e.title,n)}),$e(e)?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`p`,{className:`mobile-docs-lead`,children:$(e.intro,n)}),e.id===`skill-doc-guide`&&(0,Z.jsxs)(`div`,{className:`flex gap-2`,children:[(0,Z.jsxs)(`button`,{type:`button`,className:`mobile-docs-download`,onClick:()=>Je(`md`),children:[(0,Z.jsx)(b,{"aria-hidden":!0}),`下载 MD`]}),(0,Z.jsxs)(`button`,{type:`button`,className:`mobile-docs-download`,onClick:()=>Je(`pdf`),children:[(0,Z.jsx)(b,{"aria-hidden":!0}),`下载 PDF`]})]}),e.sections.map((e,t)=>(0,Z.jsxs)(`section`,{id:`toc-${t}`,className:`mobile-docs-rich`,children:[(0,Z.jsx)(`h3`,{children:$(e.title,n)}),(0,Z.jsx)(`div`,{className:`docs-rich-content`,dangerouslySetInnerHTML:{__html:et(e.html,n)}})]},e.id))]}):e.blocks.map((e,t)=>e.type===`subheading`?(0,Z.jsx)(`div`,{id:`toc-${t}`,children:(0,Z.jsx)(it,{block:e,query:n,onPreview:d})},t):(0,Z.jsx)(it,{block:e,query:n,onPreview:d},t)),(p||m)&&(0,Z.jsxs)(`nav`,{className:`mobile-docs-pager`,"aria-label":`文章翻页`,children:[p?(0,Z.jsxs)(`button`,{type:`button`,onClick:()=>v(p),children:[(0,Z.jsx)(`span`,{children:`上一篇`}),(0,Z.jsx)(`strong`,{children:p.title})]}):(0,Z.jsx)(`span`,{}),m?(0,Z.jsxs)(`button`,{type:`button`,className:`is-next`,onClick:()=>v(m),children:[(0,Z.jsx)(`span`,{children:`下一篇`}),(0,Z.jsx)(`strong`,{children:m.title})]}):(0,Z.jsx)(`span`,{})]})]}),(0,Z.jsx)(C,{open:c,onOpenChange:l,title:`目录`,children:(0,Z.jsx)(`div`,{className:`flex flex-col`,children:h.map(e=>(0,Z.jsx)(`button`,{type:`button`,className:`mobile-docs-toc`,onClick:()=>y(e.key),children:e.title},e.key))})}),(0,Z.jsx)(se,{apiBase:``,attachment:u?{name:u.alt.includes(`.`)?u.alt:`${u.alt}.png`,url:u.src}:void 0,onClose:()=>d(void 0)})]})}function Xe({apiBase:e}){let[t,n]=(0,P.useState)(),[r,i]=(0,P.useState)(!1),[a,o]=(0,P.useState)(0);(0,P.useEffect)(()=>{let t=!0;return i(!1),ot(e).then(e=>{t&&n(e)}).catch(()=>{t&&(n([]),i(!0))}),()=>{t=!1}},[e,a]);let s=(0,P.useMemo)(()=>st(t||[]),[t]);return t?r?(0,Z.jsx)(`section`,{className:`mobile-docs`,children:(0,Z.jsx)(N,{kind:`error`,title:`版本动态加载失败`,onRetry:()=>{n(void 0),o(e=>e+1)}})}):s.length?(0,Z.jsx)(`section`,{className:`mobile-docs`,children:(0,Z.jsx)(`ol`,{className:`mobile-versions`,children:s.map(e=>(0,Z.jsxs)(`li`,{id:e.id,children:[(0,Z.jsx)(`h2`,{className:`mobile-versions-date`,children:e.date}),(0,Z.jsx)(`div`,{className:`mobile-docs-group`,children:e.items.map(e=>(0,Z.jsx)(`div`,{className:`mobile-versions-entry`,children:Qe(e.description).map((e,t)=>(0,Z.jsx)(`p`,{children:e},t))},e.id))})]},e.id))})}):(0,Z.jsx)(`section`,{className:`mobile-docs`,children:(0,Z.jsx)(N,{kind:`empty`,title:`暂无版本动态`})}):(0,Z.jsx)(`section`,{className:`mobile-docs`,children:(0,Z.jsx)(A,{rows:4,label:`正在加载版本动态…`})})}function Ze(e){return`version-${e.replace(/\D/g,``)}`}function Qe(e){let t=e.replace(/<br\b[^>]*>|<\/br\s*>/gi,`
`),n=new DOMParser().parseFromString(t,`text/html`);return n.querySelectorAll(`script, style`).forEach(e=>e.remove()),(n.body.textContent||``).split(/\r?\n/).map(e=>e.trim()).filter(Boolean)}var Q=[{id:`skill-doc-concept`,level:2,type:`skill-doc`,title:`优质技能（Skill）介绍`,intro:`了解什么是优质 Skill，以及 Skill 的组成要素与典型应用场景。`,sections:V},{id:`skill-doc-guide`,level:2,type:`skill-doc`,title:`技能（Skill）编写规范`,intro:`本文档定义 MaxAI 平台中 Skill（技能）的编写标准与最佳实践。所有内置技能和用户技能均须遵循本规范。`,sections:Oe},{id:`skill-doc-create`,level:2,type:`skill-doc`,title:`技能（Skill）开发指南`,intro:Ee,sections:De}];function $e(e){return`type`in e&&e.type===`skill-doc`}function et(e,t){if(!t.trim())return e;let n=RegExp(`(${tt(t.trim())})`,`ig`);return e.split(/(<[^>]*>)/g).map(e=>e.startsWith(`<`)?e:e.replace(n,`<mark class="docs-search-hit">$1</mark>`)).join(``)}function tt(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function $(e,t){return t.trim()?e.split(RegExp(`(${tt(t.trim())})`,`ig`)).map((e,n)=>e.toLowerCase()===t.trim().toLowerCase()?(0,Z.jsx)(`mark`,{className:`docs-search-hit`,children:e},n):e):e}var nt=[...R.map(e=>e.id===`advanced-guide`?{...e,children:e.children.filter(e=>e.id!==`email-guide`).map(e=>e.id===`service-config`?{...e,children:[{id:`email-guide`,title:`集团统邮接入指南`}]}:e.id===`scenario-square`?{...e,children:[{id:`scenario-square-main`,title:`场景广场`},{id:`personal-skills`,title:`个人技能`},{id:`experts`,title:`专家/专家团`}]}:e)}:e),{id:`skill-docs`,title:`技能开发规范`,children:Q.map(({id:e,title:t})=>({id:e,title:t}))}];function rt(e){return`/maxai/maxai-manual/${e}`}function it({block:e,query:t,onPreview:n}){if(e.type===`paragraph`)return(0,Z.jsx)(`p`,{className:`mt-3 whitespace-pre-wrap text-sm leading-7 text-muted-foreground`,children:$(e.text,t)});if(e.type===`subheading`)return(0,Z.jsx)(`h3`,{className:`mt-5 text-base font-medium`,children:$(e.text,t)});if(e.type===`note`)return(0,Z.jsx)(`p`,{role:`note`,className:`mt-3 rounded-lg border-l-4 border-primary/40 bg-primary/5 px-4 py-3 text-sm leading-6 text-muted-foreground`,children:$(e.text,t)});if(e.type===`list`)return(0,Z.jsx)(`ul`,{className:`mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground`,children:e.items.map((e,n)=>(0,Z.jsx)(`li`,{children:$(e,t)},`${e}-${n}`))});if(e.type===`table`)return(0,Z.jsx)(`div`,{className:`mt-4 overflow-x-auto rounded-lg border`,children:(0,Z.jsx)(`table`,{className:`w-full min-w-[32rem] border-collapse text-left text-sm`,children:(0,Z.jsx)(`tbody`,{children:e.rows.map((e,n)=>(0,Z.jsx)(`tr`,{className:n===0?`bg-muted/60 font-medium`:`border-t`,children:e.map((e,r)=>(0,Z.jsx)(`td`,{className:`px-3 py-2 align-top`,children:$(e,t)},`${n}-${r}`))},n))})})});if(e.type!==`image`)return null;let r={src:rt(e.src),alt:e.alt,crop:e.crop},i=e.crop,a=i?i.sourceWidth*(1-i.left):0;return(0,Z.jsx)(`button`,{type:`button`,"aria-label":`放大查看${e.alt}`,className:`group mt-4 block max-w-full overflow-hidden rounded-lg border bg-muted/20 p-2 text-left`,onClick:()=>n(r),children:i?(0,Z.jsx)(`div`,{className:`relative mx-auto max-w-full overflow-hidden`,style:{aspectRatio:`${a} / ${i.sourceHeight}`},children:(0,Z.jsx)(`img`,{src:r.src,alt:r.alt,loading:`lazy`,className:`absolute top-0 max-w-none transition group-hover:opacity-90`,style:{width:`${100/(1-i.left)}%`,left:`${-i.left*100/(1-i.left)}%`}})}):(0,Z.jsx)(`img`,{src:r.src,alt:r.alt,loading:`lazy`,className:`max-h-[34rem] w-full object-contain transition group-hover:opacity-90`})})}var at=[...pe.filter(e=>e.level===2),...Q];async function ot(e){return((await f(e,`/teamclaw/dashboard/versionDynamics`)).data||[]).map((e,t)=>({id:String(e.id||t),date:String(e.createTime||`—`),description:String(e.description||``)})).sort((e,t)=>t.date.localeCompare(e.date))}function st(e){let t=new Map;return e.forEach(e=>{let n=e.date.slice(0,10)||`—`,r=t.get(n);r?r.items.push(e):t.set(n,{id:Ze(n),date:n,items:[e]})}),[...t.values()]}function ct(e){return p()?(0,Z.jsx)(He,{apiBase:e.apiBase,mode:e.mode}):(0,Z.jsx)(lt,{...e})}function lt({apiBase:e,mode:t=`docs`,isAdmin:n=!1}){let r=a(),o=i(),[s,c]=(0,P.useState)(`docs`);return t===`versions`?(0,Z.jsx)(ft,{apiBase:e}):t===`skill-spec`?(0,Z.jsx)(dt,{onBack:()=>r(`/docs`),onNavigate:e=>r(`/skill-spec#${e}`),onSkills:()=>r(`/square`),locationHash:o.hash}):(0,Z.jsxs)(`div`,{className:`docs-home`,children:[(0,Z.jsxs)(`nav`,{className:`docs-tabs`,role:`tablist`,"aria-label":`帮助中心内容`,children:[(0,Z.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":s===`docs`,className:s===`docs`?`docs-tab active`:`docs-tab`,onClick:()=>c(`docs`),children:`帮助文档`}),(0,Z.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":s===`videos`,className:s===`videos`?`docs-tab active`:`docs-tab`,onClick:()=>c(`videos`),children:`教学视频`}),(0,Z.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":s===`guides`,className:s===`guides`?`docs-tab active`:`docs-tab`,onClick:()=>c(`guides`),children:`指引文档`}),(0,Z.jsx)(`span`,{id:`docs-tabs-actions`,className:`docs-tabs-actions`})]}),s===`docs`?(0,Z.jsx)(ut,{navigate:r,locationHash:o.hash}):s===`videos`?(0,Z.jsx)(Fe,{apiBase:e,isAdmin:n}):(0,Z.jsx)(ze,{apiBase:e,isAdmin:n})]})}function ut({navigate:e,locationHash:t}){let[n,r]=(0,P.useState)(``),[i,a]=(0,P.useState)(`intro`),[c,l]=(0,P.useState)(()=>Q.some(e=>`#${e.id}`===t)?{"getting-started":!1,"advanced-guide":!1,"skill-docs":!0}:t===`#email-guide`?{"getting-started":!1,"advanced-guide":!0,"scenario-square":!1,"projects-overview":!1,"service-config":!0,"skill-docs":!1}:{}),[u,d]=(0,P.useState)(0),[f,p]=(0,P.useState)(0),[h,_]=(0,P.useState)(null),v=(0,P.useRef)(null),x=(0,P.useRef)(null),S=(0,P.useRef)(``),C=(0,P.useRef)({}),ee=at,w=(e,t=`smooth`)=>{let n=C.current[e],r=v.current;if(!n||!r)return;a(e);let i=Number.parseFloat(window.getComputedStyle(n).scrollMarginTop)||0,o=n.getBoundingClientRect().top-r.getBoundingClientRect().top+r.scrollTop-i;r.scrollTo({top:o,behavior:t})},k=t=>{S.current=t,e(`/docs#${t}`),w(t)};(0,P.useEffect)(()=>{let e=t.slice(1);if(S.current=C.current[e]?e:``,S.current){let t=window.setTimeout(()=>{S.current===e&&w(e,`auto`)},0);return()=>window.clearTimeout(t)}},[t]),(0,P.useEffect)(()=>{let e=x.current,t=Array.from((e==null?void 0:e.querySelectorAll(`[data-docs-nav-id]`))||[]).find(e=>e.dataset.docsNavId===i);if(!e||!t)return;let n=e.getBoundingClientRect(),r=t.getBoundingClientRect(),a=r.top<n.top?r.top-n.top:r.bottom>n.bottom?r.bottom-n.bottom:0;a&&e.scrollTo({top:e.scrollTop+a,behavior:`smooth`})},[i]),(0,P.useEffect)(()=>{d(0)},[n]),(0,P.useEffect)(()=>{let e=v.current,t=Array.from((e==null?void 0:e.querySelectorAll(`.docs-search-hit`))||[]);if(p(t.length),!t.length)return;t.forEach(e=>e.classList.remove(`docs-search-hit-active`));let r=Math.min(u,t.length-1);if(r!==u){d(r);return}let i=t[r];i.classList.add(`docs-search-hit-active`);let o=i.closest(`article[id]`);if(o!=null&&o.id&&a(o.id),e&&n.trim()){let t=e.getBoundingClientRect(),n=i.getBoundingClientRect();e.scrollTo({top:Math.max(0,n.top-t.top+e.scrollTop-e.clientHeight/2+n.height/2),behavior:`smooth`})}},[u,n]);let A=()=>{let e=v.current;if(!e)return;let t=e.getBoundingClientRect().top+96,n=ee.map(e=>{var t;return{id:e.id,top:((t=C.current[e.id])==null?void 0:t.getBoundingClientRect().top)??1/0}}).filter(e=>e.top<=t).at(-1);n&&a(n.id)},ne=e=>{f&&d(t=>(t+e+f)%f)},re=e=>{if(!e.target.closest(`.docs-rich-content`))return;let t=e.target.closest(`img`);t instanceof HTMLImageElement&&t.src&&_({src:t.src,alt:t.alt||`帮助文档图片`})},j=e=>{let t=document.createElement(`a`);t.href=`/maxai/word/MaxAI-Skill编写规范-V1.2.${e}`,t.download=t.href.split(`/`).pop()||`skill-spec.${e}`,t.click()},ie=e=>{var t;let n=c[e.id]!==!1,r=e.id===`scenario-square`&&(t=e.children)!=null&&t.length?e.children[0].id:e.id,a=`rounded-lg px-3 py-1 text-sm ${i===e.id?`bg-primary/10 text-primary`:`text-muted-foreground hover:bg-muted/60 hover:text-foreground`}`;return(0,Z.jsxs)(`div`,{children:[e.children?(0,Z.jsxs)(`div`,{"data-docs-nav-id":e.id,className:`flex min-h-8 items-center ${a}`,children:[(0,Z.jsx)(`button`,{type:`button`,className:`min-w-0 flex-1 text-left`,onClick:()=>k(r),children:(0,Z.jsx)(`span`,{className:`truncate`,children:e.title})}),(0,Z.jsx)(`button`,{type:`button`,"aria-label":`${n?`收起`:`展开`}${e.title}`,className:`grid size-8 shrink-0 place-items-center`,onClick:()=>l(t=>({...t,[e.id]:!n})),children:(0,Z.jsx)(g,{className:`size-3.5 transition-transform ${n?``:`-rotate-90`}`})})]}):(0,Z.jsx)(`button`,{"data-docs-nav-id":e.id,type:`button`,className:`flex min-h-8 w-full items-center text-left transition-colors ${a}`,onClick:()=>k(e.id),children:(0,Z.jsx)(`span`,{className:`truncate`,children:e.title})}),e.children&&n&&(0,Z.jsx)(`div`,{className:`docs-nav-subitems mt-0.5`,children:e.children.map(e=>ie(e))})]},e.id)};return(0,Z.jsxs)(`section`,{className:`docs-layout grid h-full min-h-0 w-full overflow-hidden overscroll-none bg-background`,children:[(0,Z.jsx)(`aside`,{className:`flex min-h-0 flex-col border-r bg-background`,children:(0,Z.jsx)(`nav`,{ref:x,"aria-label":`帮助文档目录`,className:`docs-nav min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3`,children:nt.map(e=>(0,Z.jsxs)(`div`,{className:`mb-1`,children:[(0,Z.jsxs)(`button`,{type:`button`,className:`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-sm font-medium text-foreground hover:bg-muted/60`,onClick:()=>l(t=>({...t,[e.id]:t[e.id]===!1})),children:[(0,Z.jsx)(`span`,{children:e.title}),(0,Z.jsx)(g,{className:`size-4 text-muted-foreground transition-transform ${c[e.id]===!1?`-rotate-90`:``}`})]}),c[e.id]!==!1&&(0,Z.jsx)(`div`,{className:`mt-1 grid gap-0.5`,children:e.children.map(e=>ie(e))})]},e.id))})}),(0,Z.jsx)(`main`,{ref:v,onScroll:A,onWheelCapture:()=>{S.current=``},onPointerDownCapture:()=>{S.current=``},onTouchMoveCapture:()=>{S.current=``},onKeyDownCapture:()=>{S.current=``},onLoadCapture:()=>{S.current&&w(S.current,`auto`)},className:`min-h-0 min-w-0 overflow-x-hidden overflow-y-auto overscroll-contain`,children:(0,Z.jsxs)(`div`,{className:`docs-body`,children:[(0,Z.jsxs)(`header`,{className:`docs-page-header`,children:[(0,Z.jsx)(`h2`,{className:`docs-page-title`,children:`MaxAI 操作手册`}),(0,Z.jsxs)(`div`,{className:`docs-search-box`,children:[(0,Z.jsx)(te,{className:`size-4 shrink-0`,"aria-hidden":`true`}),(0,Z.jsx)(s,{"aria-label":`搜索帮助文档`,value:n,onChange:e=>r(e.target.value),onKeyDown:e=>{e.key===`Escape`&&r(``),e.key===`Enter`&&ne(1)},placeholder:`搜索帮助文档`,className:`docs-search-input`}),n&&(0,Z.jsxs)(`span`,{className:`docs-search-controls`,children:[(0,Z.jsx)(`span`,{className:`docs-search-count`,children:`${f?u+1:0}/${f}`}),(0,Z.jsx)(o,{"aria-label":`上一个结果`,disabled:!f,variant:`ghost`,size:`icon-xs`,className:`docs-search-action`,onClick:()=>ne(-1),children:(0,Z.jsx)(y,{})}),(0,Z.jsx)(o,{"aria-label":`下一个结果`,disabled:!f,variant:`ghost`,size:`icon-xs`,className:`docs-search-action`,onClick:()=>ne(1),children:(0,Z.jsx)(g,{})}),(0,Z.jsx)(o,{"aria-label":`关闭搜索`,variant:`ghost`,size:`icon-xs`,className:`docs-search-action`,onClick:()=>r(``),children:(0,Z.jsx)(m,{})})]})]})]}),(0,Z.jsx)(`p`,{className:`docs-intro`,children:`本手册汇总 MaxAI 入门、任务处理、场景与专家使用、项目协作、自动化任务、优化建议与服务配置说明`}),ee.map(e=>(0,Z.jsx)(`article`,{id:e.id,ref:t=>{C.current[e.id]=t},onClick:re,className:`scroll-mt-24 py-8`,children:$e(e)?(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`h3`,{className:`text-xl font-semibold tracking-tight`,children:$(e.title,n)}),(0,Z.jsx)(`p`,{className:`mt-3 text-sm leading-7 text-muted-foreground`,children:$(e.intro,n)})]}),e.id===`skill-doc-guide`&&(0,Z.jsxs)(`div`,{className:`flex gap-2`,children:[(0,Z.jsxs)(o,{type:`button`,variant:`outline`,size:`sm`,onClick:()=>j(`md`),children:[(0,Z.jsx)(b,{}),`MD`]}),(0,Z.jsxs)(o,{type:`button`,variant:`outline`,size:`sm`,onClick:()=>j(`pdf`),children:[(0,Z.jsx)(b,{}),`PDF`]})]})]}),(0,Z.jsx)(`div`,{className:`mt-8 space-y-8`,children:e.sections.map(e=>(0,Z.jsxs)(`section`,{className:`docs-rich-section`,children:[(0,Z.jsx)(`h4`,{className:`text-lg font-semibold tracking-tight`,children:$(e.title,n)}),(0,Z.jsx)(`div`,{className:`docs-rich-content`,dangerouslySetInnerHTML:{__html:et(e.html,n)}})]},e.id))})]}):(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`h3`,{className:`text-xl font-semibold tracking-tight`,children:$(e.title,n)}),e.blocks.map((t,r)=>(0,Z.jsx)(it,{block:t,query:n,onPreview:_},`${e.id}-${r}`))]})},e.id))]})}),(0,Z.jsx)(O,{open:!!h,onOpenChange:e=>!e&&_(null),children:(0,Z.jsxs)(E,{fullscreen:!0,className:`docs-image-preview p-0`,children:[(0,Z.jsx)(T,{children:(0,Z.jsx)(D,{children:h==null?void 0:h.alt})}),h&&(0,Z.jsx)(`div`,{className:`docs-image-preview-body`,children:h.crop?(0,Z.jsx)(`div`,{className:`docs-image-preview-crop`,style:{aspectRatio:`${h.crop.sourceWidth*(1-h.crop.left)} / ${h.crop.sourceHeight}`,width:`min(100%, ${85*h.crop.sourceWidth*(1-h.crop.left)/h.crop.sourceHeight}dvh)`},children:(0,Z.jsx)(`img`,{src:h.src,alt:h.alt,style:{width:`${100/(1-h.crop.left)}%`,marginLeft:`${-h.crop.left*100/(1-h.crop.left)}%`}})}):(0,Z.jsx)(`img`,{src:h.src,alt:h.alt})})]})})]})}function dt({onBack:e,onNavigate:t,onSkills:n,locationHash:r}){let[i,a]=(0,P.useState)(r.slice(1)||F[0].id);(0,P.useEffect)(()=>{let e=r.slice(1);e&&F.some(t=>t.id===e)&&a(e)},[r]);let s=F.find(e=>e.id===i)||F[0],c=e=>{let t=document.createElement(`a`);t.href=`/maxai/word/MaxAI-Skill编写规范-V1.2.${e}`,t.download=t.href.split(`/`).pop()||`skill-spec`,t.click()};return(0,Z.jsxs)(`section`,{className:`mx-auto max-w-5xl space-y-6 p-6 sm:p-10`,children:[(0,Z.jsxs)(`header`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,Z.jsxs)(`div`,{children:[(0,Z.jsx)(`h1`,{className:`text-2xl font-semibold`,children:`技能（Skill）编写规范`}),(0,Z.jsx)(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:`概念、规范与开发指南`})]}),(0,Z.jsxs)(o,{variant:`outline`,onClick:e,children:[(0,Z.jsx)(h,{}),`帮助文档`]})]}),(0,Z.jsx)(`div`,{className:`flex flex-wrap gap-2 border-b pb-3`,children:F.map(e=>(0,Z.jsx)(o,{variant:i===e.id?`secondary`:`ghost`,onClick:()=>{a(e.id),t(e.id)},children:e.title},e.id))}),(0,Z.jsxs)(`article`,{id:s.id,className:`rounded-xl border bg-card p-6`,children:[(0,Z.jsx)(`h2`,{className:`text-lg font-semibold`,children:s.title}),s.paragraphs.map(e=>(0,Z.jsx)(`p`,{className:`mt-3 text-sm leading-7 text-muted-foreground`,children:e},e)),s.bullets&&(0,Z.jsx)(`ul`,{className:`mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-muted-foreground`,children:s.bullets.map(e=>(0,Z.jsx)(`li`,{children:e},e))}),s.code&&(0,Z.jsx)(`pre`,{className:`mt-4 overflow-x-auto rounded-lg bg-muted p-4 text-xs leading-6`,children:(0,Z.jsx)(`code`,{children:s.code})})]}),(0,Z.jsxs)(`div`,{className:`flex flex-wrap gap-2`,children:[(0,Z.jsxs)(o,{variant:`outline`,onClick:()=>c(`md`),children:[(0,Z.jsx)(b,{}),`下载 Markdown`]}),(0,Z.jsxs)(o,{variant:`outline`,onClick:()=>c(`pdf`),children:[(0,Z.jsx)(b,{}),`下载 PDF`]}),(0,Z.jsx)(o,{variant:`link`,onClick:n,children:`前往个人技能`})]})]})}function ft({apiBase:e}){let t=a(),n=i(),[r,s]=(0,P.useState)([]),[c,l]=(0,P.useState)(``),[u,d]=(0,P.useState)(!0),f=(0,P.useRef)(null),p=(0,P.useRef)({}),m=(0,P.useRef)(``),g=(0,P.useRef)(!1),_=(0,P.useRef)(null),v=(0,P.useMemo)(()=>st(r),[r]),y=(0,P.useCallback)(e=>{t({pathname:n.pathname,search:n.search,hash:`#${e}`},{replace:!0})},[n.pathname,n.search,t]),b=(0,P.useCallback)((e,t=`smooth`,n=!0)=>{let r=f.current,i=p.current[e];if(!r||!i)return;let a=i.getBoundingClientRect().top-r.getBoundingClientRect().top+r.scrollTop-24;typeof r.scrollTo==`function`?r.scrollTo({top:a,behavior:t}):r.scrollTop=a,m.current=e,l(e),n&&y(e)},[y]);return(0,P.useEffect)(()=>{let t=!0;return ot(e).then(e=>{t&&s(e)}).catch(()=>{t&&s([])}).finally(()=>{t&&d(!1)}),()=>{t=!1}},[e]),(0,P.useEffect)(()=>{if(g.current||!v.length)return;let e=n.hash.slice(1),t=v.find(t=>t.id===e)||v[0];g.current=!0,b(t.id,`auto`,!1)},[v,n.hash,b]),(0,P.useEffect)(()=>()=>{_.current!==null&&cancelAnimationFrame(_.current)},[]),(0,Z.jsxs)(`section`,{className:`version-dynamics-page`,children:[(0,Z.jsxs)(`aside`,{className:`version-sidebar`,children:[(0,Z.jsxs)(`header`,{className:`version-sidebar-header`,children:[(0,Z.jsx)(`h1`,{children:`版本动态`}),(0,Z.jsxs)(o,{type:`button`,variant:`ghost`,size:`sm`,className:`version-back-button`,onClick:()=>t(`/service-config`),children:[(0,Z.jsx)(h,{"aria-hidden":!0}),`返回`]})]}),(0,Z.jsx)(`nav`,{className:`version-nav`,"aria-label":`版本日期导航`,"aria-busy":u,children:u?(0,Z.jsx)(`div`,{className:`version-nav-skeleton`,"aria-hidden":`true`,children:[24,20,28,24,16,22].map((e,t)=>(0,Z.jsx)(k,{className:`h-3.5 motion-reduce:animate-none`,style:{width:`${e*4}px`}},t))}):v.map(e=>(0,Z.jsx)(`button`,{type:`button`,"aria-current":c===e.id?`location`:void 0,className:`version-nav-item flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-primary/5 hover:text-foreground${c===e.id?` bg-primary/10 text-primary`:``}`,onClick:()=>b(e.id),children:e.date},e.id))})]}),(0,Z.jsx)(`main`,{ref:f,className:`version-main`,onScroll:()=>{_.current===null&&(_.current=requestAnimationFrame(()=>{_.current=null;let e=f.current;if(!e||!v.length)return;let t=e.getBoundingClientRect().top+48,n=v[0];v.forEach(e=>{var r;(((r=p.current[e.id])==null?void 0:r.getBoundingClientRect().top)??1/0)<=t&&(n=e)}),n.id!==m.current&&(m.current=n.id,l(n.id),y(n.id))}))},children:(0,Z.jsx)(`div`,{className:`version-body`,"aria-busy":u,children:u?(0,Z.jsxs)(`div`,{role:`status`,"aria-label":`正在加载版本动态`,className:`version-skeleton`,children:[(0,Z.jsx)(`span`,{className:`sr-only`,children:`正在加载版本动态…`}),[0,1,2].map(e=>(0,Z.jsxs)(`section`,{className:`version-skeleton-section`,"aria-hidden":`true`,children:[(0,Z.jsx)(k,{className:`mb-4 h-5 w-24 motion-reduce:animate-none`}),(0,Z.jsxs)(`div`,{className:`version-skeleton-lines`,children:[(0,Z.jsx)(k,{className:`h-3.5 w-full motion-reduce:animate-none`}),(0,Z.jsx)(k,{className:`h-3.5 w-11/12 motion-reduce:animate-none`}),(0,Z.jsx)(k,{className:`h-3.5 w-3/4 motion-reduce:animate-none`})]})]},e))]}):v.length?v.map(e=>(0,Z.jsxs)(`section`,{id:e.id,ref:t=>{p.current[e.id]=t},className:`version-section`,children:[(0,Z.jsx)(`h2`,{className:`version-section-title`,children:e.date}),(0,Z.jsx)(`ul`,{className:`version-entry-list`,children:e.items.map(e=>(0,Z.jsx)(`li`,{className:`version-entry`,children:(0,Z.jsx)(`div`,{className:`version-entry-desc`,children:Qe(e.description).map((t,n)=>(0,Z.jsx)(`div`,{children:t},`${e.id}-${n}`))})},e.id))})]},e.id)):(0,Z.jsxs)(`p`,{className:`version-empty`,children:[(0,Z.jsx)(x,{"aria-hidden":!0}),`暂无版本动态`]})})})]})}export{ct as DocsPage};