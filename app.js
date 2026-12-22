/* ================= config.js ================= */
// Paste your deployed Apps Script Web App URL (ends with /exec)
window.CFG = { API_URL: 'https://script.google.com/macros/s/AKfycbyx8B0i7fhACUYBmabEB0Lwz8eiN7P35-f6sqK1aaZVGrGPHtJOhfQKgYTtcWzhZK8/exec' };

/* ================= i18n.js ================= */
window.I18N = {
 en:{
  vnRec:'Voice note',vnStop:'Done',vnDelete:'Delete',vnNoSupport:'Voice recording isn\'t supported on this browser.',vnDenied:'Microphone access was blocked. Allow it in your browser / phone settings and try again.',vnFail:'Can\'t play',vnStopFirst:'Finish the recording first (tap Done).',vnTooLong:'The voice note is too long.',vnRecording:'Recording…',
  mpGps:'My current location',mpPick:'Choose on Google Maps',mpStep1:'Open Google Maps and find the place.',mpStep2:'Tap Share › Copy link, come back and paste it here.',mpOpenG:'Open Google Maps',mpPasteH:'Paste the Google Maps link',mpPaste:'Paste',mpBad:'That isn\'t a Google Maps link.',mpGpsFail:'Couldn\'t get your location. Allow location access and try again.',mpGpsWait:'Getting your location…',mpOpenIn:'Open in Google Maps',mpDir:'Directions',mpSet:'Location pinned',
  shH:'Shared project',shRo:'View only',shTeam:'Open in the app',shLogin:'Team member? Log in',shStop:'Stop sharing',shStopped:'Sharing stopped. The old link no longer works.',shExpired:'This link is not available. It may have been stopped by the project owner.',shBy:'Sales contact',saving:'Saving…',shShared:'Shared by link',
  puH:'Phone notifications',puSub:'Get a notification on your phone a day before each visit and follow-up — with Call and WhatsApp buttons right on it.',puOn:'Turn on',puIsOn:'On for this phone',puTest:'Send a test',puTestSent:'Test sent — it should arrive in a few seconds.',puBlocked:'Notifications are blocked for this app. Allow them in your phone / browser settings.',puNoSupport:'This browser can\'t receive notifications.',puIos:'On iPhone: first install the app (Share › Add to Home Screen), open it from the home screen, then turn this on.',puT:'Turn on phone reminders',puLater:'Later',puDone:'Phone notifications are on',puDoneB:'You\'ll get reminders with Call and WhatsApp buttons.',puWait:'Not ready yet on the server. Ask the admin to finish setup.',cnH:'Call',cnTap:'Tap to call',puFail:'Couldn\'t turn on notifications. Check the internet and try again.',
  nbNotif:'Notifications',nbVisits:'Visits',nbMsgs:'Messages',toLbl:'To',selAll:'Select all',selNone:'Clear',msgSentN:'people',recips:'recipients',
  pjAttach:'Attach a project',pjSend:'Send in a message',pjOpen:'Opportunities',pjPast:'Past projects',pjRemove:'Remove',pjAttached:'Attached project',notfound:'Not found.',
  oActivity:'What the company does',oLocation:'Location / site',oNeeds:'Problem / what they need',oVisitH:'Site visit',oVisitDate:'Visit date',oVisitTime:'Time',oCommitH:'Next commitment',oCommitWhat:'What (e.g. send proposal, call back)',oCommitDate:'Date',oCompanyH:'Company',oPipeH:'Pipeline',oVisitRep:'Visit report',
  vTitle:'Upcoming visits',vNone:'No visits booked yet.',vNext:'Next',vToday:'Today',vTomorrow:'Tomorrow',vInDays:'In {n} days',vCall:'Call',vReport:'Open visit report',vAddCal:'Add to Google Calendar',vOwner:'Sales owner',vVisits:'Visits',
  vWaVisit:'site visit',vWaMsg:'Hello {p}, this is {me} from Arabian SSS. A quick reminder of our {w} with {c} on {d}. Looking forward to it. Thank you.',
  pg_created:'New opportunity',pg_details:'Needs added',pg_visit:'Visit booked',pg_moved:'Visit rescheduled',pgS1:'Created',pgS2:'Details',pgS3:'Visit',
  remT:'Tomorrow',remToday:'Today',remVisit:'Site visit',visitRep:'Visit booked — report ready to fill',visitHl:'Visit',
  calT:'Connect your calendar',calB:'All site visits (and your follow-ups) appear in your calendar automatically and stay up to date, with full details.',calGoogle:'Google Calendar',calApple:'Apple Calendar',calCopy:'Copy calendar link',calLater:'Later',calNote:'You only do this once. New or changed visits reach the calendar automatically (Google can take a few hours).',calH:'Calendar',calSub:'Subscribe once — visits and follow-ups sync to your calendar.',calOpen:'Connect calendar',
  trOutCreate:'Create report PDF',trOutHint:'Set the logos and the sign-off names. The PDF is saved to Drive and Library › Technical.',trRoleClient:'Client',trReviewedBy:'Reviewed by (optional)',trApprovedBy:'Approved by (optional)',trIncPhotos:'Include photos',trCoverPhoto:'Use the first photo on the cover',trOutDoneB:'Saved to Drive and Library › Technical.',trOutReady:'Report PDF ready',
  navHome:'Home',navMsg:'Messages',
  wkH:'Continue your work',wkNone:'You\'re all caught up — nothing waiting for you.',wkDraft:'Unsaved draft',wkDraftRep:'Technical report (not submitted)',wkDraftEditRep:'Report edit (not saved)',wkDraftOff:'Commercial offer (not submitted)',wkDraftEditOff:'Offer edit (not saved)',wkSaved:'saved',wkContinue:'Continue',wkDiscard:'Discard',wkDiscardQ:'Discard this draft?',
  wkReq:'Report requested',wkStart:'Start report',wkRepOpen:'Report not finished',wkFinish:'Finish',wkRejected:'Offer rejected — fix and resubmit',wkFix:'Fix',wkPending:'Waiting for approval',wkView:'View',wkNoOffer:'Report without an offer',wkCreate:'Create offer',wkFollow:'Follow up',wkNoContact:'No contact yet',wkDays:'days since last contact',wkApprove:'Needs your approval',wkReview:'Review',wkUsers:'New account requests',wkLibReq:'Library uploads',wkRecent:'Recent activity',wkAll:'See all',wkMore:'more',draftRestored:'Your unsaved draft was restored.',menu:'Menu',
  username:'Username',unPh:'Username or phone number',unLbl:'Username / Phone number',unRule:'English letters, spaces, _ and - only.',badName:'Username: English letters, spaces, _ and - only (2–40).',nameTaken:'This username is already taken.',badPhone:'Enter a valid phone number (digits only, max 11).',showPw:'Show password',hidePw:'Hide password',pickDept:'Choose department',
  login:'Log in',create:'Create account',install:'Install app',instT:'Install the app',instIos:'In Safari tap the Share button, then "Add to Home Screen".',instOther:'Open your browser menu (⋮) and choose "Install app" or "Add to Home screen".',welcome:'Team Portal',subLogin:'Inspection, sales and offers — all in one place',subCreate:'Request access — an admin will review it',
  phone:'Phone number',pass:'Password',name:'Username',role:'Role',submit:'Submit',signin:'Sign in',
  technical:'Technical',sales:'Sales',financial:'Financial',admin:'Admin',
  sentT:'Request sent',sentB:'Awaiting approval from the administrator.',ok:'OK',
  notif:'Notifications',none:'No notifications',approve:'Approve',reject:'Reject',approved:'Approved',rejected:'Rejected',
  newReq:'New account request',pending:'Your account is awaiting approval.',rej:'Your request was rejected.',bad:'Wrong phone or password.',
  req:'Please fill all fields.',noApi:'API URL is not configured (js/config.js).',net:'Network error.',exists:'This phone is already registered.',
  library:'Library',account:'My Account',messages:'Messaging Center',changePhoto:'Change photo',save:'Save',cancel:'Cancel',dragHint:'Drag to reposition, use the slider to zoom',saved:'Saved',oldPass:'Current password',newPass:'New password (leave empty to keep)',badOld:'Current password is incorrect.',profile:'Profile',uploading:'Uploading…',soonPage:'This section is coming in a later phase.',phoneId:'Phone (ID) — cannot be changed',menu:'Menu',
  stTitle:'Storage',stBySec:'By section',stByExt:'By format',stDiag:'Diagnose',stMore:'Show more',stMissing:'Missing from Drive',
  selMode:'Select',selShare:'Share selected',selCopied:'Names and links copied',
  edit:'Edit',saveChanges:'Save changes',trEdit:'Edit technical report',ofEdit:'Edit commercial offer',ofResubmit:'Save & send for approval',ofEditReapprove:'Saving your changes sends this offer back to the admin for approval.',lastEdit:'Last edited',history:'Edit history',fieldsChanged:'field(s) changed',activity:'Activity log',activitySub:'Every create, edit, approval and delete',logEmpty:'No activity yet.',act_create:'Created',act_update:'Edited',act_delete:'Deleted',act_approve:'Approved',act_reject:'Rejected',act_output:'PDF created',act_replace:'File replaced',repNote:'The new file takes the place of the current one. The link stays the same.',repDone:'The file was replaced.',editBig:'This file is too large to edit here (over 1 MB). Use Replace file.',repAgain:'It will need admin approval again.',repKind:'An image can only be replaced by an image, and a document by a document.',ent_report:'Report',ent_offer:'Offer',ent_opportunity:'Opportunity',ent_library:'Library',ent_user:'Account',repEdited:'Your report was edited',superseded:'Replaced by a newer version',
  outH:'Outputs',outCreate:'Create outputs (PDF)',outRecreate:'Re-create PDF',outOpen:'Open PDF',outHint:'Set each company\'s role and logo. The PDF is saved to Drive and to Library › Reports.',outNoLogo:'No logo',outRole:'Role',outLogo:'Logo',outPhoto:'Cover photo (optional)',outNoPhoto:'No photo',outCaption:'Photo caption',outPickPhoto:'Choose photo',outGen:'Generate PDF',outFail:'Could not create the PDF. Try again.',outDoneT:'PDF ready',outDoneB:'Saved to Drive and Library › Reports.',outRoleClient:'Prepared for',outRoleInsp:'Inspection company',outRoleRepair:'Repair organization',share:'Share',linkCopied:'Link copied',outReady:'Offer PDF ready',lib_reports:'Reports',
  ofSub:'Commercial offers',rqNew:'Request technical report',ofReports:'Reports',ofMine:'My offers',rqList:'Requests',ofHas:'Offer created',ofCreate:'Create offer',ofNoReports:'No technical reports yet. Ask the technical team for one.',ofBlank:'+ Offer without a report',ofEmpty:'No offers yet.',rqEmpty:'No requests yet.',rq_open:'Open',rq_done:'Report ready',rqCompany:'Company',rqWork:'Nature of work',rqNotes:'Notes',rqSentT:'Request sent',rqSentB:'The technical team has been notified.',rqOpen:'Requests from financial',rqBy:'By',rqStart:'Start report',ofNew:'New commercial offer',ofFrom:'Based on report',ofParties:'Parties',ofPrepFor:'Prepared for',ofAttn:'Department / attention',ofInspCo:'Inspection company',ofRepCo:'Repair organization (optional)',ofRepCoV:'Repair organization',ofDetailsH:'Offer details',ofTitle:'Offer title (asset / service)',ofSubtitle:'Subtitle',ofDocSt:'Document status',ofDocStDef:'For client commercial review',ofCur:'Currency',ofVat:'VAT',vat_excl:'excluding VAT',vat_incl:'including VAT',ofBasisH:'Commercial basis',ofSummary:'Executive summary',ofItemsA:'Inspection services',ofItemsB:'Repair services',ofDesc:'Description of services',ofBasis:'Basis',ofPrice:'Price',ofItem:'Item',ofDetails:'Details',ofSubManual:'Section lump sum (if items have no prices)',ofSubA:'Subtotal A — Inspection',ofSubB:'Subtotal B — Repair',ofGrand:'Grand total (A + B)',ofBankInsp:'Bank details — inspection company',ofBankRep:'Bank details — repair organization',bk_name:'Bank name',bk_branch:'Branch',bk_swift:'SWIFT code',bk_account:'Account number',bk_iban:'IBAN',ofTerms:'Commercial terms',ofValidity:'Offer validity',ofPayment:'Payment terms',ofMobil:'Mobilization lead time',ofExec:'Estimated execution period',ofClauses:'Scope basis & conditions',ofScope:'Included basis',ofAuth:'Repair authorization',ofProv:'Client provisions',ofExcl:'Exclusions / variations',ofDeliv:'Deliverables',ofSigns:'Authorized submission',ofSignInsp:'Inspection — name / title',ofSignRep:'Repair — name / title',ofSubmit:'Submit for approval',offNeed:'Prepared for, offer title and at least one item are required.',offPrice:'Enter prices (per item or section lump sum).',ofOkT:'Offer submitted',ofOkB:'The admin will review and approve it.',ofOkAdmT:'Offer saved',ofOkAdmB:'Approved automatically (admin).',of_pending:'Awaiting approval',of_approved:'Approved',of_rejected:'Rejected',offer:'Offer',newOffer:'New commercial offer',offerApproved:'Offer approved',offerRejected:'Offer rejected',newReqRep:'Technical report requested',reqDone:'Requested report is ready',
  hub:'My Hub',trNew:'New technical report',trSub:'Technical reports',trEmpty:'No reports yet.',trSearch:'Search client, ref, plant…',trClient:'Client',trPlant:'Plant / site',trRef:'Reference no.',trRev:'Rev',trDate:'Date',trStatus:'Status',stat_draft:'Draft',stat_review:'For review',stat_issued:'Issued',trObj:'Service objective',trEquip:'Equipment type',eq_piping:'Piping',eq_vessels:'Pressure vessels',eq_hx:'Heat exchangers',eq_psv:'PSVs',eq_other:'Other',trOther:'Specify equipment',trInputs:'Reported inputs',in_component:'Component',in_material:'Material',in_dim:'Diameter / thickness',in_ind:'Visible indication',in_hist:'Service history',trHyp:'Damage hypotheses',trWp:'Scope work packages',wp_title:'Work package',wp_desc:'Description',trOpt:'Optional services',trMeth:'Methodology',trMethNotes:'Methodology notes',trDisp:'Disposition',di_finding:'Finding / condition',di_action:'Disposition / action',trItp:'ITP points',itp_point:'Inspection point',itp_type:'Type',itp_hold:'Hold',itp_witness:'Witness',itp_review:'Review',trPhotos:'Photos',trAddPhoto:'Add photo',trPhotoDesc:'Photo description',trAddRow:'Add row',trSubmit:'Submit report',trNeed:'Client, equipment type and service objective are required.',photoBig:'A photo is too large.',newRep:'New technical report',trBy:'Prepared by',hi:'Hello',soon:'More modules are coming in the next phases.',logout:'Log out',loading:'Loading…',
  inbox:'Inbox',sentBox:'Sent',newMsg:'New message',selectDept:'Department',writeMsg:'Message',send:'Send',from:'From',to:'To',reply:'Reply',close:'Close',
  noMsgs:'Your inbox is empty.',noSent:'You have not sent any messages yet.',noPeople:'No approved people in this department yet.',pickPerson:'Please choose a recipient.',
  msgSent:'Message sent',msgSentTo:'Delivered to',newMsgFrom:'New message from',tooLong:'Message is too long (max 2000 characters).',notfound:'Recipient not found.',forbidden:'Not allowed.',auth:'Please log in again.',
  lib_companies:'Companies',lib_technical:'Technical data',lib_documents:'Documents',lib_hse:'HSE',libSub:'Company files, technical data, documents and safety records',
  addData:'Add data',docType:'Type',pickType:'Choose type',docName:'Document name',chooseFile:'Choose file',noFile:'No file selected',changeFile:'Change file',emptyFile:'The file is empty.',expired:'Upload expired, please try again.',repFile:'Replace file',libSoon:'Coming soon.',imgHint:'Tap a page to see its images.',imgNone:'No removable images on this page.',imgTitle:'Images on page',imgDel:'Delete selected images',imgPick:'Choose an image first.',imgSure:'Tap again to confirm',imgRepeat:'Will be removed from pages:',pgAdd:'Add page',pgBlank:'Blank page',pgImg:'Image',pgPdf:'Pages from another PDF',pgWhere:'Position',pgFirst:'At the beginning',pgAfter:'After page',pgBadImg:'Could not read this image.',pdfPages:'PDF pages',pdfCount:'Pages',pdfBad:'Could not open this PDF.',pdfLocked:'This PDF is password protected.',gmail:'Your Google email',badGmail:'This email is not a valid Google account.',offNote:'The file opens in Google\'s editor and saves automatically. Press "Done editing" when you finish.',offOpen:'Allow editing',offGo:'Open editor',offDone:'Done editing',upQueued:'Waiting…',upSaving:'Saving…',upRetry:'Retry',upBusy:'This file is already being replaced.',upKeep:'Uploads continue while you browse the app. If it closes, they resume when you open it again.',needFile:'Please choose a file.',
  tabApproved:'Approved',tabPending:'Pending',tabMine:'My submissions',search:'Search by name…',addedBy:'Added by',addedOn:'Added',approvedOn:'Approved',stPending:'Awaiting approval',stRejected:'Rejected',
  libEmpty:'Nothing here yet.',libSubT:'Submitted for approval',libSubB:'An admin will review it before it appears in the library.',libAddedT:'Added to the library',libAddedB:'Approved automatically (admin).',
  del:'Delete',confirmDel:'Delete this item permanently?',newLib:'New library submission',libApproved:'Library item approved',libRejected:'Library item rejected',open:'Open',items:'items',pendingN:'pending',
  lib_track:'Track Sheet',all:'All',oSub:'Sales pipeline — opportunities and follow-ups',oNew:'New opportunity',oEdit:'Edit opportunity',oView:'Opportunity',oSearch:'Search company, person, service…',oEmpty:'No opportunities here yet.',oCompany:'Company',oKey:'Key person',oEmail:'Email',oService:'Service / interest',oStage:'Stage',oPri:'Priority',oLast:'Last contact',oNotes:'Next step / notes',oNeedCo:'Company name is required.',oBadEmail:'Enter a valid email address.',oLocked:'Synced and locked',oLockedHint:'Synced from a report/offer — company and service are locked.',
  src_report:'From report',src_offer:'From offer',
  st_lead:'Lead',st_first:'First Contact',st_meeting:'Meeting / Site Visit',st_proposal:'Proposal Sent',st_negotiation:'Negotiation',st_won:'Won',st_lost:'Lost',st_hold:'On Hold',
  pr_auto:'Auto (by stage)',pr_high:'High',pr_medium:'Medium',pr_low:'Low',pr_none:'None'},
 ar:{
  vnRec:'رسالة صوتية',vnStop:'تم',vnDelete:'امسح',vnNoSupport:'التسجيل الصوتي مش مدعوم في المتصفح ده.',vnDenied:'الميكروفون مقفول. اسمح بيه من إعدادات المتصفح / الموبايل وجرب تاني.',vnFail:'مش قادر يشغّل',vnStopFirst:'خلّص التسجيل الأول (دوس تم).',vnTooLong:'الرسالة الصوتية طويلة.',vnRecording:'بيسجّل…',
  mpGps:'موقعي الحالي',mpPick:'اختار من Google Maps',mpStep1:'افتح Google Maps ودوّر على المكان.',mpStep2:'دوس مشاركة › نسخ الرابط، وارجع الصق اللينك هنا.',mpOpenG:'افتح Google Maps',mpPasteH:'الصق لينك Google Maps',mpPaste:'لصق',mpBad:'ده مش لينك Google Maps.',mpGpsFail:'مش قادر يحدد موقعك. اسمح بالوصول للموقع وجرب تاني.',mpGpsWait:'بيحدد موقعك…',mpOpenIn:'افتح في Google Maps',mpDir:'الاتجاهات',mpSet:'تم تحديد الموقع',
  shH:'مشروع متشارك',shRo:'عرض فقط',shTeam:'افتح في التطبيق',shLogin:'من الفريق؟ سجّل دخول',shStop:'وقف المشاركة',shStopped:'المشاركة اتوقفت. اللينك القديم مش هيشتغل.',shExpired:'اللينك ده مش متاح. ممكن صاحب المشروع وقف المشاركة.',shBy:'مسؤول المبيعات',saving:'بيحفظ…',shShared:'متشارك بلينك',
  puH:'إشعارات الموبايل',puSub:'يجيلك إشعار على الموبايل قبل كل زيارة أو التزام بيوم — وعليه زرار اتصال وزرار واتساب.',puOn:'تفعيل',puIsOn:'متفعّل على الموبايل ده',puTest:'ابعت تجربة',puTestSent:'اتبعتت تجربة — هتوصل خلال ثواني.',puBlocked:'الإشعارات مقفولة للتطبيق ده. اسمح بيها من إعدادات الموبايل / المتصفح.',puNoSupport:'المتصفح ده مش بيستقبل إشعارات.',puIos:'على الآيفون: نزّل التطبيق الأول (مشاركة › إضافة إلى الشاشة الرئيسية)، افتحه من الشاشة الرئيسية، وبعدين فعّل.',puT:'فعّل تذكيرات الموبايل',puLater:'بعدين',puDone:'إشعارات الموبايل اتفعّلت',puDoneB:'هيجيلك التذكير وعليه زرار اتصال وواتساب.',puWait:'لسه مش جاهز على السيرفر. كلّم الأدمن يكمّل الإعداد.',cnH:'اتصال',cnTap:'دوس للاتصال',puFail:'مقدرناش نفعّل الإشعارات. اتأكد من النت وجرب تاني.',
  nbNotif:'الإشعارات',nbVisits:'الزيارات',nbMsgs:'الرسائل',toLbl:'إلى',selAll:'اختار الكل',selNone:'إلغاء الكل',msgSentN:'أشخاص',recips:'مستلمين',
  pjAttach:'إرفاق مشروع',pjSend:'ابعته في رسالة',pjOpen:'الفرص الحالية',pjPast:'مشاريع سابقة',pjRemove:'شيل',pjAttached:'المشروع المرفق',notfound:'مش موجود.',
  oActivity:'الشركة شغالة في إيه',oLocation:'الموقع / المصنع',oNeeds:'المشكلة / محتاجين إيه',oVisitH:'الزيارة',oVisitDate:'ميعاد الزيارة',oVisitTime:'الساعة',oCommitH:'الالتزام الجاي',oCommitWhat:'إيه (مثلاً: ابعت عرض، اتصل تاني)',oCommitDate:'التاريخ',oCompanyH:'الشركة',oPipeH:'المرحلة',oVisitRep:'تقرير الزيارة',
  vTitle:'الزيارات الجاية',vNone:'مفيش زيارات متحددة لسه.',vNext:'الأقرب',vToday:'النهارده',vTomorrow:'بكرة',vInDays:'بعد {n} أيام',vCall:'اتصال',vReport:'افتح تقرير الزيارة',vAddCal:'ضيفها لـ Google Calendar',vOwner:'مسؤول المبيعات',vVisits:'الزيارات',
  vWaVisit:'الزيارة',vWaMsg:'أهلاً {p}، معاك {me} من Arabian SSS. حابب أأكد ميعاد {w} مع {c} يوم {d}. في انتظار لقاء حضرتك، شكراً.',
  pg_created:'فرصة جديدة',pg_details:'اتضافت الاحتياجات',pg_visit:'اتحدد ميعاد الزيارة',pg_moved:'اتغيّر ميعاد الزيارة',pgS1:'اتسجلت',pgS2:'التفاصيل',pgS3:'الزيارة',
  remT:'بكرة',remToday:'النهارده',remVisit:'زيارة',visitRep:'اتحددت زيارة — التقرير جاهز تكمّله',visitHl:'زيارة',
  calT:'اربط التقويم بتاعك',calB:'كل الزيارات (ومتابعاتك) هتظهر في التقويم بتاعك لوحدها وتفضل متحدّثة، وفيها كل التفاصيل.',calGoogle:'Google Calendar',calApple:'Apple Calendar',calCopy:'انسخ لينك التقويم',calLater:'بعدين',calNote:'بتعملها مرة واحدة بس. أي زيارة جديدة أو متغيّرة بتوصل التقويم لوحدها (جوجل ممكن ياخد كام ساعة).',calH:'التقويم',calSub:'اشترك مرة واحدة — الزيارات والمتابعات بتتزامن مع التقويم.',calOpen:'اربط التقويم',
  trOutCreate:'إنشاء PDF للتقرير',trOutHint:'حدد اللوجوهات وأسماء التوقيع. الملف هيتحفظ في Drive وفي المكتبة › الفني.',trRoleClient:'العميل',trReviewedBy:'راجعه (اختياري)',trApprovedBy:'اعتمده (اختياري)',trIncPhotos:'ضيف الصور',trCoverPhoto:'استخدم أول صورة في الغلاف',trOutDoneB:'اتحفظ في Drive وفي المكتبة › الفني.',trOutReady:'ملف التقرير جاهز',
  navHome:'الرئيسية',navMsg:'الرسائل',
  wkH:'كمّل شغلك',wkNone:'مفيش حاجة مستنياك دلوقتي 👌',wkDraft:'مسودة مش محفوظة',wkDraftRep:'تقرير فني (لسه ما اتبعتش)',wkDraftEditRep:'تعديل تقرير (لسه ما اتحفظش)',wkDraftOff:'عرض سعر (لسه ما اتبعتش)',wkDraftEditOff:'تعديل عرض (لسه ما اتحفظش)',wkSaved:'اتحفظت',wkContinue:'كمّل',wkDiscard:'امسح',wkDiscardQ:'تمسح المسودة دي؟',
  wkReq:'طلب تقرير',wkStart:'ابدأ التقرير',wkRepOpen:'تقرير لسه مخلصش',wkFinish:'كمّله',wkRejected:'عرض مرفوض — عدّله وابعته تاني',wkFix:'عدّل',wkPending:'مستني الموافقة',wkView:'عرض',wkNoOffer:'تقرير من غير عرض سعر',wkCreate:'اعمل عرض',wkFollow:'تابع',wkNoContact:'لسه محصلش تواصل',wkDays:'يوم من آخر تواصل',wkApprove:'محتاج موافقتك',wkReview:'راجع',wkUsers:'طلبات حسابات جديدة',wkLibReq:'رفع ملفات للمكتبة',wkRecent:'آخر النشاط',wkAll:'عرض الكل',wkMore:'كمان',draftRestored:'رجّعنا المسودة اللي ما اتحفظتش.',menu:'القائمة',
  username:'اسم المستخدم',unPh:'اسم المستخدم أو رقم الموبايل',unLbl:'اسم المستخدم / رقم الموبايل',unRule:'حروف إنجليزية ومسافة و _ و - فقط.',badName:'اسم المستخدم: حروف إنجليزية ومسافة و _ و - فقط (من 2 إلى 40).',nameTaken:'اسم المستخدم مستخدم بالفعل.',badPhone:'اكتب رقم موبايل صحيح (أرقام فقط، 11 رقم كحد أقصى).',showPw:'إظهار كلمة المرور',hidePw:'إخفاء كلمة المرور',pickDept:'اختر القسم',
  login:'تسجيل الدخول',create:'إنشاء حساب',install:'تثبيت التطبيق',instT:'تثبيت التطبيق',instIos:'في Safari اضغط زر المشاركة، ثم "إضافة إلى الشاشة الرئيسية".',instOther:'افتح قائمة المتصفح (⋮) واختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".',welcome:'بوابة الفريق',subLogin:'التقارير الفنية والمبيعات والعروض في مكان واحد',subCreate:'اطلب الانضمام — سيراجع الأدمن طلبك',
  phone:'رقم التليفون',pass:'كلمة المرور',name:'اسم المستخدم',role:'الوظيفة',submit:'إرسال',signin:'دخول',
  technical:'فني',sales:'مبيعات',financial:'مالي',admin:'أدمن',
  sentT:'تم إرسال الطلب',sentB:'في انتظار موافقة المسؤول.',ok:'تمام',
  notif:'الإشعارات',none:'لا توجد إشعارات',approve:'قبول',reject:'رفض',approved:'تم القبول',rejected:'تم الرفض',
  newReq:'طلب إنشاء حساب جديد',pending:'حسابك في انتظار الموافقة.',rej:'تم رفض طلبك.',bad:'رقم التليفون أو كلمة المرور غير صحيحة.',
  req:'من فضلك املأ كل الحقول.',noApi:'رابط الـ API غير مضبوط (js/config.js).',net:'خطأ في الاتصال.',exists:'رقم التليفون مسجل بالفعل.',
  library:'المكتبة',account:'حسابي',messages:'مركز الرسائل',changePhoto:'تغيير الصورة',save:'حفظ',cancel:'إلغاء',dragHint:'اسحب لتحريك الصورة واستخدم المقياس للتكبير',saved:'تم الحفظ',oldPass:'كلمة المرور الحالية',newPass:'كلمة مرور جديدة (اتركها فارغة للإبقاء)',badOld:'كلمة المرور الحالية غير صحيحة.',profile:'البيانات الشخصية',uploading:'جارٍ الرفع…',soonPage:'هذا القسم سيتوفر في مرحلة قادمة.',phoneId:'رقم التليفون (المعرّف) — لا يمكن تغييره',menu:'القائمة',
  stTitle:'التخزين',stBySec:'حسب القسم',stByExt:'حسب الصيغة',stDiag:'فحص أكبر الملفات',stMore:'عرض المزيد',stMissing:'غير موجود على Drive',
  selMode:'تحديد',selShare:'مشاركة المحدد',selCopied:'تم نسخ الأسماء والروابط',
  edit:'تعديل',saveChanges:'حفظ التعديلات',trEdit:'تعديل التقرير الفني',ofEdit:'تعديل العرض التجاري',ofResubmit:'حفظ وإرسال للاعتماد',ofEditReapprove:'حفظ التعديلات هيرجّع العرض للأدمن عشان يعتمده تاني.',lastEdit:'آخر تعديل',history:'سجل التعديلات',fieldsChanged:'حقل اتغير',activity:'سجل النشاط',activitySub:'كل إضافة وتعديل واعتماد وحذف',logEmpty:'لا يوجد نشاط بعد.',act_create:'إضافة',act_update:'تعديل',act_delete:'حذف',act_approve:'اعتماد',act_reject:'رفض',act_output:'إنشاء PDF',act_replace:'استبدال ملف',repNote:'الملف الجديد هياخد مكان الحالي، والرابط زي ما هو.',repDone:'تم استبدال الملف.',editBig:'الملف أكبر من إنه يتعدل هنا (أكتر من 1 ميجا). استخدم استبدال الملف.',repAgain:'هيحتاج اعتماد الأدمن من جديد.',repKind:'الصورة تتبدل بصورة بس، والمستند بمستند.',ent_report:'تقرير',ent_offer:'عرض',ent_opportunity:'فرصة',ent_library:'المكتبة',ent_user:'حساب',repEdited:'تم تعديل تقريرك',superseded:'استُبدل بنسخة أحدث',
  outH:'المخرجات',outCreate:'إنشاء المخرجات (PDF)',outRecreate:'إعادة إنشاء الـ PDF',outOpen:'فتح الـ PDF',outHint:'حدد دور ولوجو كل شركة. الملف هيتحفظ في Drive وفي المكتبة › التقارير.',outNoLogo:'بدون لوجو',outRole:'الدور',outLogo:'لوجو',outPhoto:'صورة الغلاف (اختياري)',outNoPhoto:'بدون صورة',outCaption:'وصف الصورة',outPickPhoto:'اختر صورة',outGen:'إنشاء PDF',outFail:'تعذر إنشاء الملف. حاول مرة أخرى.',outDoneT:'الملف جاهز',outDoneB:'اتحفظ في Drive وفي المكتبة › التقارير.',outRoleClient:'مقدم إلى',outRoleInsp:'شركة الفحص',outRoleRepair:'جهة الإصلاح',share:'مشاركة',linkCopied:'تم نسخ الرابط',outReady:'ملف العرض جاهز',lib_reports:'التقارير',
  ofSub:'العروض التجارية',rqNew:'طلب تقرير فني',ofReports:'التقارير',ofMine:'عروضي',rqList:'الطلبات',ofHas:'تم عمل عرض',ofCreate:'إنشاء عرض',ofNoReports:'لا توجد تقارير فنية بعد. اطلب تقريرًا من الفريق الفني.',ofBlank:'+ عرض بدون تقرير',ofEmpty:'لا توجد عروض بعد.',rqEmpty:'لا توجد طلبات بعد.',rq_open:'مفتوح',rq_done:'التقرير جاهز',rqCompany:'الشركة',rqWork:'طبيعة العمل',rqNotes:'ملاحظات',rqSentT:'تم إرسال الطلب',rqSentB:'تم إخطار الفريق الفني.',rqOpen:'طلبات من القسم المالي',rqBy:'بواسطة',rqStart:'ابدأ التقرير',ofNew:'عرض تجاري جديد',ofFrom:'بناءً على تقرير',ofParties:'الأطراف',ofPrepFor:'مقدم إلى',ofAttn:'القسم / عناية',ofInspCo:'شركة الفحص',ofRepCo:'جهة الإصلاح (اختياري)',ofRepCoV:'جهة الإصلاح',ofDetailsH:'بيانات العرض',ofTitle:'عنوان العرض (المعدة / الخدمة)',ofSubtitle:'عنوان فرعي',ofDocSt:'حالة المستند',ofDocStDef:'للمراجعة التجارية من العميل',ofCur:'العملة',ofVat:'الضريبة',vat_excl:'غير شامل الضريبة',vat_incl:'شامل الضريبة',ofBasisH:'الأساس التجاري',ofSummary:'ملخص تنفيذي',ofItemsA:'خدمات الفحص',ofItemsB:'خدمات الإصلاح',ofDesc:'وصف الخدمات',ofBasis:'الأساس',ofPrice:'السعر',ofItem:'البند',ofDetails:'التفاصيل',ofSubManual:'مبلغ إجمالي للقسم (لو البنود بدون أسعار)',ofSubA:'إجمالي A — الفحص',ofSubB:'إجمالي B — الإصلاح',ofGrand:'الإجمالي الكلي (A + B)',ofBankInsp:'بيانات البنك — شركة الفحص',ofBankRep:'بيانات البنك — جهة الإصلاح',bk_name:'اسم البنك',bk_branch:'الفرع',bk_swift:'كود SWIFT',bk_account:'رقم الحساب',bk_iban:'IBAN',ofTerms:'الشروط التجارية',ofValidity:'صلاحية العرض',ofPayment:'شروط الدفع',ofMobil:'مدة التجهيز',ofExec:'مدة التنفيذ المتوقعة',ofClauses:'أساس النطاق والشروط',ofScope:'النطاق المشمول',ofAuth:'تصريح الإصلاح',ofProv:'التزامات العميل',ofExcl:'الاستثناءات / التعديلات',ofDeliv:'المخرجات',ofSigns:'التوقيعات المعتمدة',ofSignInsp:'الفحص — الاسم / الوظيفة',ofSignRep:'الإصلاح — الاسم / الوظيفة',ofSubmit:'إرسال للاعتماد',offNeed:'مطلوب: مقدم إلى، عنوان العرض، وبند واحد على الأقل.',offPrice:'اكتب الأسعار (لكل بند أو مبلغ إجمالي للقسم).',ofOkT:'تم إرسال العرض',ofOkB:'الأدمن هيراجعه ويعتمده.',ofOkAdmT:'تم حفظ العرض',ofOkAdmB:'تم اعتماده تلقائيًا (أدمن).',of_pending:'في انتظار الاعتماد',of_approved:'معتمد',of_rejected:'مرفوض',offer:'العرض',newOffer:'عرض تجاري جديد',offerApproved:'تم اعتماد العرض',offerRejected:'تم رفض العرض',newReqRep:'طلب تقرير فني',reqDone:'التقرير المطلوب جاهز',
  hub:'My Hub',trNew:'تقرير فني جديد',trSub:'التقارير الفنية',trEmpty:'لا توجد تقارير بعد.',trSearch:'ابحث بالعميل أو المرجع أو الموقع…',trClient:'العميل',trPlant:'المصنع / الموقع',trRef:'رقم المرجع',trRev:'المراجعة',trDate:'التاريخ',trStatus:'الحالة',stat_draft:'مسودة',stat_review:'للمراجعة',stat_issued:'صادر',trObj:'هدف الخدمة',trEquip:'نوع المعدة',eq_piping:'مواسير',eq_vessels:'أوعية ضغط',eq_hx:'مبادلات حرارية',eq_psv:'صمامات أمان',eq_other:'أخرى',trOther:'حدد المعدة',trInputs:'المدخلات المُبلَّغ عنها',in_component:'المكوّن',in_material:'الخامة',in_dim:'القطر / السُمك',in_ind:'العيب الظاهر',in_hist:'تاريخ الخدمة',trHyp:'فرضيات التلف',trWp:'حزم أعمال النطاق',wp_title:'حزمة العمل',wp_desc:'الوصف',trOpt:'خدمات اختيارية',trMeth:'المنهجية',trMethNotes:'ملاحظات المنهجية',trDisp:'التصرف (Disposition)',di_finding:'الملاحظة / الحالة',di_action:'التصرف / الإجراء',trItp:'نقاط خطة الفحص (ITP)',itp_point:'نقطة الفحص',itp_type:'النوع',itp_hold:'Hold',itp_witness:'Witness',itp_review:'Review',trPhotos:'الصور',trAddPhoto:'إضافة صورة',trPhotoDesc:'وصف الصورة',trAddRow:'إضافة صف',trSubmit:'إرسال التقرير',trNeed:'العميل ونوع المعدة وهدف الخدمة مطلوبين.',photoBig:'إحدى الصور كبيرة جداً.',newRep:'تقرير فني جديد',trBy:'أعدّه',hi:'أهلاً',soon:'باقي الأقسام هتتضاف في المراحل الجاية.',logout:'تسجيل الخروج',loading:'جارٍ التحميل…',
  inbox:'الوارد',sentBox:'المرسل',newMsg:'رسالة جديدة',selectDept:'القسم',writeMsg:'الرسالة',send:'إرسال',from:'من',to:'إلى',reply:'رد',close:'إغلاق',
  noMsgs:'صندوق الوارد فارغ.',noSent:'لم ترسل أي رسائل بعد.',noPeople:'لا يوجد أشخاص معتمدون في هذا القسم حتى الآن.',pickPerson:'من فضلك اختر المستلم.',
  msgSent:'تم إرسال الرسالة',msgSentTo:'تم التسليم إلى',newMsgFrom:'رسالة جديدة من',tooLong:'الرسالة طويلة جدًا (الحد الأقصى 2000 حرف).',notfound:'المستلم غير موجود.',forbidden:'غير مسموح.',auth:'من فضلك سجّل الدخول مرة أخرى.',
  lib_companies:'الشركات',lib_technical:'البيانات الفنية',lib_documents:'المستندات',lib_hse:'السلامة والصحة المهنية (HSE)',libSub:'ملفات الشركات والبيانات الفنية والمستندات وسجلات السلامة',
  addData:'إضافة بيانات',docType:'النوع',pickType:'اختر النوع',docName:'اسم المستند',chooseFile:'اختر ملف',noFile:'لم يتم اختيار ملف',changeFile:'تغيير الملف',emptyFile:'الملف فاضي.',expired:'الرفع انتهت صلاحيته، حاول تاني.',repFile:'استبدال الملف',libSoon:'الخاصية دي لسه جاية.',imgHint:'اضغط على صفحة عشان تشوف صورها.',imgNone:'مفيش صور تتمسح في الصفحة دي.',imgTitle:'صور صفحة',imgDel:'مسح الصور المحددة',imgPick:'اختر صورة الأول.',imgSure:'اضغط تاني للتأكيد',imgRepeat:'هتتشال من عدد صفحات:',pgAdd:'إضافة صفحة',pgBlank:'صفحة فاضية',pgImg:'صورة',pgPdf:'صفحات من PDF تاني',pgWhere:'مكانها',pgFirst:'في الأول',pgAfter:'بعد صفحة',pgBadImg:'الصورة دي ما اتقرتش.',pdfPages:'صفحات الـ PDF',pdfCount:'عدد الصفحات',pdfBad:'ملف الـ PDF ده ما اتفتحش.',pdfLocked:'ملف الـ PDF ده محمي بكلمة سر.',gmail:'إيميل Google بتاعك',badGmail:'الإيميل ده مش حساب Google صالح.',offNote:'الملف هيفتح في محرر Google والحفظ تلقائي. لما تخلص اضغط "خلصت التعديل".',offOpen:'اسمح بالتعديل',offGo:'افتح المحرر',offDone:'خلصت التعديل',upQueued:'في الانتظار…',upSaving:'جارٍ الحفظ…',upRetry:'إعادة المحاولة',upBusy:'الملف ده بيتستبدل بالفعل.',upKeep:'الرفع بيكمل وانت بتتنقل في التطبيق. لو اتقفل، هيكمل أول ما تفتحه تاني.',needFile:'من فضلك اختر ملفًا.',
  tabApproved:'المعتمدة',tabPending:'قيد المراجعة',tabMine:'مساهماتي',search:'ابحث بالاسم…',addedBy:'أضافه',addedOn:'تاريخ الإضافة',approvedOn:'تاريخ الاعتماد',stPending:'في انتظار الموافقة',stRejected:'مرفوض',
  libEmpty:'لا يوجد شيء هنا حتى الآن.',libSubT:'تم إرسال الطلب للمراجعة',libSubB:'سيراجعه الأدمن قبل ظهوره في المكتبة.',libAddedT:'تمت الإضافة للمكتبة',libAddedB:'تم الاعتماد تلقائيًا (أدمن).',
  del:'حذف',confirmDel:'حذف هذا العنصر نهائيًا؟',newLib:'طلب إضافة جديد للمكتبة',libApproved:'تم اعتماد عنصر المكتبة',libRejected:'تم رفض عنصر المكتبة',open:'فتح',items:'عنصر',pendingN:'قيد المراجعة',
  lib_track:'شيت المتابعة',all:'الكل',oSub:'مسار المبيعات — الفرص والمتابعات',oNew:'فرصة جديدة',oEdit:'تعديل الفرصة',oView:'الفرصة',oSearch:'ابحث بالشركة أو الشخص أو الخدمة…',oEmpty:'لا توجد فرص هنا حتى الآن.',oCompany:'الشركة',oKey:'الشخص المسؤول',oEmail:'البريد الإلكتروني',oService:'الخدمة / الاهتمام',oStage:'المرحلة',oPri:'الأولوية',oLast:'آخر تواصل',oNotes:'الخطوة التالية / ملاحظات',oNeedCo:'اسم الشركة مطلوب.',oBadEmail:'اكتب بريدًا إلكترونيًا صحيحًا.',oLocked:'مزامَنة ومقفلة',oLockedHint:'مزامَنة من تقرير/عرض — اسم الشركة والخدمة مقفولان.',
  src_report:'من تقرير',src_offer:'من عرض',
  st_lead:'عميل محتمل',st_first:'أول تواصل',st_meeting:'اجتماع / زيارة موقع',st_proposal:'تم إرسال العرض',st_negotiation:'تفاوض',st_won:'تم الفوز',st_lost:'خسارة',st_hold:'معلّق',
  pr_auto:'تلقائي (حسب المرحلة)',pr_high:'عالية',pr_medium:'متوسطة',pr_low:'منخفضة',pr_none:'بدون'}
};

/* ================= api.js ================= */
// POST as text/plain => no CORS preflight with Apps Script
window.S = { token: localStorage.getItem('sss_token'), user: JSON.parse(localStorage.getItem('sss_user') || 'null') };
window.sha256 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
window.api = async (action, data = {}) => {
  if (!CFG.API_URL) return { ok: false, error: 'noApi' };
  try {
    const r = await fetch(CFG.API_URL, { method: 'POST', body: JSON.stringify({ action, token: S.token, ...data }) });
    return await r.json();
  } catch (e) { return { ok: false, error: 'net' }; }
};
window.setSession = (token, user) => {
  S.token = token; S.user = user;
  token ? (localStorage.setItem('sss_token', token), localStorage.setItem('sss_user', JSON.stringify(user)))
        : (localStorage.removeItem('sss_token'), localStorage.removeItem('sss_user'));
};

// password hash no longer depends on phone => login works with username OR phone
window.pwHash = p => sha256('sss:' + p);

/* ================= ui2.js ================= */
// Phase 2: drawer, avatar (crop + upload), My Account
const IC = {
 hub:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
 activity:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 library:'<path d="M4 5h4v15H4zM10 5h4v15h-4zM16 6l4 1-3 13-4-1z"/>',
 account:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
 messages:'<path d="M4 5h16v11H9l-5 4z"/>',
 logout:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>'
};
const ico = k => `<svg viewBox="0 0 24 24">${IC[k]}</svg>`;
// the Sheet may drop a mobile number's leading 0 (stores it as a number): show 10-digit 1xxxxxxxxx as 01xxxxxxxxx
const showPhone = p => /^1\d{9}$/.test(String(p || '')) ? '0' + p : String(p || '');
function avatarHTML(u, cls = '') {
  const ini = esc((u.name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase());
  return u.avatar ? `<img class="av-img" src="${esc(u.avatar)}" referrerpolicy="no-referrer" alt="">` : `<span class="av-ini">${ini}</span>`;
}
function refreshAvatarBtn() { $('#menuBtn').hidden = !S.user; }
function soonPage(k) { return `<div class="card"><h1>${t(k)}</h1><p class="soon">${t('soonPage')}</p></div>`; }

function initDrawer() {
  $('#menuBtn').onclick = () => ($('#drawer').hidden || $('#drawer').classList.contains('out') ? openDrawer() : closeAll());
}
let drawerT = 0;
function openDrawer() {
  const d = $('#drawer'), u = S.user; if (!u) return;
  d.innerHTML = `<div class="dh"><button class="avatar lg" id="dAv" aria-label="${t('changePhoto')}">${avatarHTML(u)}<i class="cam"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></i></button>
    <h3>${esc(u.name)}</h3><span class="role">${t(u.role)}</span><small>${esc(showPhone(u.phone))}</small></div>
    <nav>${[['hub', '#/hub'], ['library', '#/library'], ['account', '#/account'], ['messages', '#/messages']].concat(u.role === 'admin' ? [['activity', '#/log']] : []).map(([k, h]) => `<a class="tile" href="${h}" data-k="${k}">${ico(k)}<span>${t(k)}</span></a>`).join('')}
    <button class="tile out" id="dOut">${ico('logout')}<span>${t('logout')}</span></button></nav>`;
  clearTimeout(drawerT); d.classList.remove('out'); d.hidden = false; openOverlay(closeAll);
  document.body.classList.add('dopen'); $('#menuBtn').classList.add('on'); $('#menuBtn').setAttribute('aria-expanded', 'true');
  d.querySelectorAll('.tile').forEach((a, i) => a.style.setProperty('--i', i));
  d.querySelectorAll('a.tile').forEach(a => a.addEventListener('click', () => setTimeout(closeAll, 0)));
  $('#dOut').onclick = logout; $('#dAv').onclick = () => pickPhoto();
}

// ---------- photo picker + cropper ----------
function pickPhoto() {
  const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*';
  f.onchange = () => f.files[0] && cropAvatar(f.files[0]); f.click();
}
function cropAvatar(file) {
  const img = new Image(); img.onload = () => {
    const SZ = 280; let zoom = 1, ox = 0, oy = 0;
    $('#drawer').hidden = true;
    $('#modalHost').innerHTML = `<div class="pop"><h3>${t('changePhoto')}</h3><p class="hint">${t('dragHint')}</p>
      <canvas id="cv" width="${SZ}" height="${SZ}" class="crop"></canvas>
      <div class="zoom"><button class="icon-btn" id="zm">−</button><input id="zr" type="range" min="1" max="3" step="0.01" value="1"><button class="icon-btn" id="zp">+</button></div>
      <div class="err" id="cer"></div><div class="row2"><button class="btn no" id="cc">${t('cancel')}</button><button class="btn" id="cs">${t('save')}</button></div></div>`;
    openOverlay(closeAll);
    const cv = $('#cv'), cx = cv.getContext('2d'), base = Math.max(SZ / img.width, SZ / img.height);
    const clamp = () => { const mx = (img.width * base * zoom - SZ) / 2, my = (img.height * base * zoom - SZ) / 2; ox = Math.max(-mx, Math.min(mx, ox)); oy = Math.max(-my, Math.min(my, oy)); };
    const draw = (c, k) => { const w = img.width * base * zoom * k, h = img.height * base * zoom * k; c.fillStyle = '#fff'; c.fillRect(0, 0, SZ * k, SZ * k); c.drawImage(img, SZ * k / 2 - w / 2 + ox * k, SZ * k / 2 - h / 2 + oy * k, w, h); };
    const redraw = () => { clamp(); draw(cx, 1); }; redraw();
    const setZ = v => { zoom = Math.max(1, Math.min(3, v)); $('#zr').value = zoom; redraw(); };
    $('#zr').oninput = e => setZ(+e.target.value); $('#zp').onclick = () => setZ(zoom + .2); $('#zm').onclick = () => setZ(zoom - .2);
    let drag = null;
    cv.onpointerdown = e => { drag = [e.clientX - ox, e.clientY - oy]; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (drag) { ox = e.clientX - drag[0]; oy = e.clientY - drag[1]; redraw(); } };
    cv.onpointerup = () => drag = null;
    cv.onwheel = e => { e.preventDefault(); setZ(zoom - Math.sign(e.deltaY) * .1); };
    $('#cc').onclick = closeAll;
    $('#cs').onclick = async () => {
      $('#cs').disabled = true; $('#cs').textContent = t('uploading');
      const o = document.createElement('canvas'); o.width = o.height = 400; draw(o.getContext('2d'), 400 / SZ);
      let q = .9, url = o.toDataURL('image/jpeg', q);
      while (url.length * .75 > 500 * 1024 && q > .3) { q -= .1; url = o.toDataURL('image/jpeg', q); }
      const r = await api('uploadAvatar', { data: url.split(',')[1] });
      if (!r.ok) { $('#cs').disabled = false; $('#cs').textContent = t('save'); return ($('#cer').textContent = t(r.error) || r.error); }
      setSession(S.token, r.user); refreshAvatarBtn(); closeAll(); render();
    };
  };
  img.src = URL.createObjectURL(file);
}

// ---------- My Account ----------
function accountPage() {
  const u = S.user;
  return `<div class="card auth" style="margin-top:0"><div style="text-align:center"><button class="avatar lg" id="aAv">${avatarHTML(u)}<i class="cam"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></i></button>
    <p><span class="role">${t(u.role)}</span></p></div><h1 style="margin-top:12px">${t('profile')}</h1>
    ${field('aPh', 'phone', t('phoneId'), `value="${esc(showPhone(u.phone))}" disabled`)}
    ${field('aN', 'user', t('username'), `value="${esc(u.name)}" maxlength="40" autocapitalize="off" spellcheck="false"`)}
    <div class="hint">${t('unRule')}</div>
    ${field('aO', 'lock', t('oldPass'), 'type="password" autocomplete="current-password"', true)}
    ${field('aP', 'lock', t('newPass'), 'type="password" autocomplete="new-password"', true)}
    <div class="err" id="aE"></div><button class="btn" id="aS">${t('save')}</button></div>
    <div class="card auth calcard"><h3>${VIC.cal} ${t('calH')}</h3><p class="hint">${t('calSub')}</p><button class="btn ghost" id="aCal">${t('calOpen')}</button></div>
    <div class="card auth calcard"><h3>${PUSH_BELL} ${t('puH')}</h3><p class="hint">${t('puSub')}</p><div id="aPush"></div></div>`;
}
function accountBind() {
  $('#aCal').onclick = () => calPopup(false); pushCard();
  $('#aAv').onclick = pickPhoto; limitInput($('#aN'), /[^A-Za-z _-]/g);
  $('#aS').onclick = async () => {
    const name = $('#aN').value.trim().replace(/\s+/g, ' '), np = $('#aP').value, op = $('#aO').value;
    if (!name || (np && !op)) return ($('#aE').textContent = t('req'));
    if (!NAME_RE.test(name)) return ($('#aE').textContent = t('badName'));
    $('#aS').disabled = true;
    const r = await api('updateProfile', { name, oldPassHash: op ? await pwHash(op) : '', newPassHash: np ? await pwHash(np) : '' });
    $('#aS').disabled = false;
    if (!r.ok) return ($('#aE').textContent = t(r.error) || r.error);
    setSession(S.token, r.user); refreshAvatarBtn(); $('#aO').value = $('#aP').value = ''; $('#aE').textContent = ''; modal(CHECK, t('saved'), '');
  };
}

// ---------- Phase 3.1: custom dropdown (same elevated + blurred popup look) & password eye ----------
const CHEV = '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>', TICK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';
function ddHTML(id, opts, val, ph) {
  const o = opts.find(x => x.v === val);
  return `<button type="button" class="dd-btn ${o ? '' : 'ph'}" id="${id}" data-v="${esc(o ? o.v : '')}" aria-haspopup="listbox"><span>${esc(o ? o.l : (ph || '—'))}</span>${CHEV}</button>`;
}
function closeDd() { const c = $('#ddCatch'), m = $('#ddMenu'); c && c.remove(); m && m.remove(); const b = document.querySelector('.dd-btn.open'); b && b.classList.remove('open'); }
function ddBind(id, opts, cb) {
  const btn = $('#' + id); if (!btn) return;
  btn.onclick = () => ddOpen(btn, opts, cb);
}
// opens our dropdown menu under/over any .dd-btn (also used for dropdowns inside repeatable rows)
function ddOpen(btn, opts, cb) {
  {
    closeDd(); btn.classList.add('open');
    const c = document.createElement('div'); c.id = 'ddCatch'; c.className = 'dd-catch';
    const m = document.createElement('div'); m.id = 'ddMenu'; m.className = 'pop dd'; m.setAttribute('role', 'listbox');
    m.innerHTML = opts.map(o => `<button type="button" class="dd-item ${o.v === btn.dataset.v ? 'on' : ''}" data-v="${esc(o.v)}"><span>${esc(o.l)}</span>${TICK}</button>`).join('');
    document.body.append(c, m);
    const r = btn.getBoundingClientRect(), h = m.offsetHeight, room = innerHeight - r.bottom;
    const top = room >= h + 14 || room >= r.top ? r.bottom + 6 : r.top - h - 6;
    m.style.cssText = `left:${Math.max(8, Math.min(r.left, innerWidth - r.width - 8))}px;top:${Math.max(8, top)}px;width:${r.width}px`;
    c.onclick = closeDd;
    m.querySelectorAll('.dd-item').forEach(i => i.onclick = () => {
      const o = opts.find(x => x.v === i.dataset.v);
      btn.dataset.v = o.v; btn.classList.remove('ph'); btn.firstElementChild.textContent = o.l; closeDd(); cb && cb(o.v);
    });
  };
}
document.addEventListener('keydown', e => e.key === 'Escape' && closeDd());

const EYE = '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF = '<svg viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 5.1A10 10 0 0112 5c6.4 0 10 7 10 7a17 17 0 01-3.2 4M6.5 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.3-1M9.9 9.9a3 3 0 004.2 4.2"/></svg>';
const FI = {
  user: '<path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>'
};
function field(id, icon, label, attrs = '', pw = false) {
  return `<label for="${id}">${label}</label><div class="fld ${pw ? 'pw' : ''}"><svg viewBox="0 0 24 24">${FI[icon]}</svg><input id="${id}" ${attrs}>${pw ? `<button type="button" class="eye" data-eye="${id}" aria-label="${t('showPw')}">${EYE}</button>` : ''}</div>`;
}
function bindEyes() {
  document.querySelectorAll('[data-eye]').forEach(b => b.onclick = () => {
    const i = $('#' + b.dataset.eye), show = i.type === 'password';
    i.type = show ? 'text' : 'password'; b.innerHTML = show ? EYE_OFF : EYE; b.setAttribute('aria-label', t(show ? 'hidePw' : 'showPw'));
  });
}
// username filter: English letters + space + _ + - only
const NAME_RE = /^[A-Za-z][A-Za-z _-]{1,39}$/;
// PHONE RULE (all current and future fields): every phone input = digits only, max 11.
// Any <input inputmode="tel"> or type="tel" is enforced here automatically (no per-field code needed).
const PHONE_MAX = 11, PHONE_RE = /^\d{6,11}$/;
document.addEventListener('input', e => {
  const el = e.target; if (!el.matches || !el.matches('input[inputmode="tel"],input[type="tel"]')) return;
  const v = el.value.replace(/\D/g, '').slice(0, PHONE_MAX);
  if (v !== el.value) { el.value = v; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
}, true);
function limitInput(el, re) { el.addEventListener('input', () => { const v = el.value.replace(re, ''); if (v !== el.value) { el.value = v; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); } }); }

/* ================= messages.js ================= */
// Phase 3: Messaging Center (inbox / sent / compose: department -> person -> write -> send)
const MSG = { tab: 'inbox', items: [], dir: null };
const WARN = '<svg viewBox="0 0 24 24"><path d="M12 7v6M12 17h.01"/></svg>';
const fmtDate = s => new Date(s).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });

function messagesPage() {
  return `<div class="msgs"><div class="mhead"><h1>${t('messages')}</h1><button class="btn sm" id="mNew">+ ${t('newMsg')}</button></div>
    <div class="tabs" id="mTabs"><button data-tab="inbox">${t('inbox')}<b class="cnt" id="mCnt" hidden></b></button><button data-tab="sent">${t('sentBox')}</button></div>
    <div class="card mlist" id="mList"><div class="empty">${t('loading')}</div></div></div>`;
}

function messagesBind() {
  MSG.items = []; MSG.dir = null;
  $('#mNew').onclick = () => composeMsg();
  document.querySelectorAll('#mTabs button').forEach(b => b.onclick = () => { MSG.tab = b.dataset.tab; msgPaint(); });
  document.querySelectorAll('#mTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === MSG.tab));
  msgLoad();
}

async function msgLoad() {
  const r = await api('messages');
  if (!$('#mList')) return;                       // user left the page meanwhile
  if (!r.ok) { if (r.error === 'auth') return logout(); $('#mList').innerHTML = `<div class="empty">${esc(t(r.error))}</div>`; return; }
  MSG.items = r.items; msgPaint();
}

function msgPaint() {
  if (!$('#mList')) return;
  document.querySelectorAll('#mTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === MSG.tab));
  const inbox = MSG.items.filter(m => !m.mine), unread = inbox.filter(m => !m.read).length;
  const c = $('#mCnt'); c.hidden = !unread; c.textContent = unread; setMsgBadge(unread);
  // sent to several people at once (same batchId) = one row in "Sent"
  let list = MSG.tab === 'inbox' ? inbox : MSG.items.filter(m => m.mine);
  if (MSG.tab !== 'inbox') { const g = {}; list = list.filter(m => { if (!m.batchId) return true; if (g[m.batchId]) { g[m.batchId].group.push(m.to); return false; } m.group = [m.to]; g[m.batchId] = m; return true; }); }
  $('#mList').innerHTML = list.length ? list.map(m => {
    const p = m.mine ? m.to : m.from, un = !m.mine && !m.read, grp = m.group && m.group.length > 1;
    return `<button class="mrow ${un ? 'unread' : ''}" data-id="${esc(m.id)}"><span class="avatar sm ${grp ? 'grp' : ''}">${grp ? m.group.length : avatarHTML(p)}</span>
      <span class="mmain"><span class="mtop"><b>${grp ? esc(m.group.map(u => u.name).join(', ')) : esc(p.name)}</b><em>${grp ? m.group.length + ' ' + t('recips') : t(p.role)}</em><time>${fmtDate(m.createdAt)}</time></span>
      <span class="mprev">${m.voice ? `<i class="mtag vn">${lico('mic')} ${fmtDur(m.voiceDur)}</i> ` : ''}${m.proj ? `<i class="mtag">${lico('clip')} ${esc(m.proj.company)}</i> ` : ''}${esc(m.body)}</span></span>${un ? '<i class="dot"></i>' : ''}</button>`;
  }).join('') : `<div class="empty">${t(MSG.tab === 'inbox' ? 'noMsgs' : 'noSent')}</div>`;
  $('#mList').querySelectorAll('.mrow').forEach(b => b.onclick = () => openMsg(MSG.items.find(m => m.id === b.dataset.id)));
}

function openMsg(m) {
  if (!m) return;
  const p = m.mine ? m.to : m.from, grp = m.group && m.group.length > 1;
  $('#modalHost').innerHTML = `<div class="pop wide"><div class="mdh"><span class="avatar sm ${grp ? 'grp' : ''}">${grp ? m.group.length : avatarHTML(p)}</span>
    <div><b>${t(m.mine ? 'to' : 'from')}: ${grp ? esc(m.group.map(u => u.name).join(', ')) : esc(p.name)}</b><small>${grp ? m.group.length + ' ' + t('recips') : t(p.role)} · ${fmtDate(m.createdAt)}</small></div></div>
    ${m.body ? `<div class="mbody">${esc(m.body)}</div>` : ''}${m.voice ? `<div class="vnmsg">${vnPlayerHTML('vnM', m.voiceDur)}</div>` : ''}${m.proj ? `<label>${t('pjAttached')}</label>${projCard(m.proj)}` : ''}<div class="vacts" id="xActs"></div>
    <div class="row2"><button class="btn ghost" id="xc">${t('close')}</button>${m.mine ? '' : `<button class="btn" id="xr">${t('reply')}</button>`}</div></div>`;
  openOverlay(closeAll); $('#xc').onclick = closeAll;
  if (m.voice) vnPlayerBind('vnM', m.voiceDur, () => vnRemote(m.id));
  if (!m.mine) $('#xr').onclick = () => composeMsg(m.from, m.proj);
  $('#modalHost').querySelectorAll('.pjcard').forEach(a => a.addEventListener('click', () => setTimeout(closeAll, 0)));
  msgPeople(m).then(P => { const box = $('#xActs'); if (box) box.innerHTML = msgIntents(m, P).join(''); });
  if (!m.mine && !m.read) { m.read = true; msgPaint(); api('markMsgRead', { ids: [m.id] }); }
}

async function composeMsg(pre, preProj) {
  if (!MSG.dir) {
    const r = await api('directory');
    if (!r.ok) return modal(WARN, t('messages'), t(r.error) || r.error);
    MSG.dir = r.items;
  }
  const DEPTS = ['admin', 'technical', 'sales', 'financial'].map(r => ({ v: r, l: t(r) }));
  let dept = pre ? pre.role : '', sel = pre ? [pre] : [];
  const has = ph => sel.some(u => u.phone === ph);
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('newMsg')}</h3>
    <label>${t('selectDept')}</label>
    ${ddHTML('cD', DEPTS, dept, t('pickDept'))}
    <div id="cP" class="plist"></div><div id="cTo" class="tochips"></div>
    <label>${t('writeMsg')}</label><textarea id="cB" rows="5" maxlength="2000"></textarea>
    <div id="vnBox"></div><div id="pjSel"></div>
    <div class="ctools"><button type="button" class="btn ghost sm" id="vnRec">${lico('mic')} ${t('vnRec')}</button><button type="button" class="btn ghost sm" id="pjAdd">${lico('clip')} ${t('pjAttach')}</button></div><div id="pjBox"></div>
    <div class="err" id="cE"></div>
    <div class="row2"><button class="btn ghost" id="cC">${t('cancel')}</button><button class="btn" id="cS">${t('send')}</button></div></div>`;
  openOverlay(closeAll);
  const vr = vnRecorder($('#vnBox'), st => { $('#vnRec').hidden = st !== 'idle'; if (st !== 'rec') $('#cE').textContent = ''; });
  $('#vnRec').onclick = () => { $('#cE').textContent = ''; vr.start(); };
  $('#cC').onclick = () => { vr.stop(false); closeAll(); };
  const chips = () => {   // everyone picked so far, from any department
    $('#cTo').innerHTML = sel.length ? `<span class="tolbl">${t('toLbl')} (${sel.length})</span>` + sel.map(u => `<span class="tochip"><span class="avatar xs">${avatarHTML(u)}</span>${esc(u.name)}<button type="button" data-x="${esc(u.phone)}" aria-label="${t('pjRemove')}">×</button></span>`).join('') : '';
    $('#cTo').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { sel = sel.filter(u => u.phone !== b.dataset.x); people(); });
  };
  const people = () => {
    const box = $('#cP'), list = MSG.dir.filter(u => u.role === dept), allOn = list.length && list.every(u => has(u.phone));
    box.innerHTML = !dept ? '' : list.length ? (list.length > 1 ? `<button type="button" class="pall" id="cAll">${allOn ? t('selNone') : t('selAll')} · ${list.length}</button>` : '') + list.map(u => `<button type="button" class="prow ${has(u.phone) ? 'on' : ''}" data-p="${esc(u.phone)}"><span class="avatar sm">${avatarHTML(u)}</span><span><b>${esc(u.name)}</b><small>${esc(showPhone(u.phone))}</small></span><i class="pchk"></i></button>`).join('') : `<div class="empty">${t('noPeople')}</div>`;
    box.querySelectorAll('.prow').forEach(b => b.onclick = () => { const u = MSG.dir.find(x => x.phone === b.dataset.p); sel = has(u.phone) ? sel.filter(x => x.phone !== u.phone) : [...sel, u]; $('#cE').textContent = ''; people(); });
    if ($('#cAll')) $('#cAll').onclick = () => { sel = allOn ? sel.filter(u => u.role !== dept) : [...sel, ...list.filter(u => !has(u.phone))]; people(); };
    chips();
  };
  ddBind('cD', DEPTS, v => { dept = v; people(); });
  people();
  let proj = preProj || null;
  const showProj = () => { $('#pjSel').innerHTML = proj ? projCard(proj, `<button type="button" class="pjx" aria-label="${t('pjRemove')}">×</button>`) : ''; $('#pjAdd').hidden = !!proj;
    const x = $('#pjSel .pjx'); if (x) x.onclick = e => { e.preventDefault(); proj = null; showProj(); };
    const a = $('#pjSel .pjcard'); if (a) a.onclick = e => e.preventDefault(); };
  $('#pjAdd').onclick = () => { if ($('#pjBox').innerHTML) { $('#pjBox').innerHTML = ''; return; } projPicker(o => { proj = o; $('#pjBox').innerHTML = ''; showProj(); }); };
  showProj();
  $('#cS').onclick = async () => {
    const body = $('#cB').value.trim(), clip = vr.clip;
    if (vr.recording()) return ($('#cE').textContent = t('vnStopFirst'));
    if (!sel.length || (!body && !clip)) return ($('#cE').textContent = t(sel.length ? 'req' : 'pickPerson'));
    if (clip && clip.blob.size > 2e6) return ($('#cE').textContent = t('vnTooLong'));
    btnBusy($('#cS'), true, t('send') + '…'); $('#cE').textContent = '';
    const r = await api('sendMessage', { toPhones: sel.map(u => u.phone), body, projId: proj ? proj.id : '', ...(clip ? { voice: await blobB64(clip.blob), voiceMime: clip.mime, voiceDur: Math.round(clip.dur) } : {}) });
    if (!r.ok) { btnBusy($('#cS'), false); return ($('#cE').textContent = t(r.error) || r.error); }
    const name = sel.length > 1 ? sel.length + ' ' + t('msgSentN') + ': ' + sel.map(u => u.name).join(lang === 'ar' ? '، ' : ', ') : sel[0].name; closeAll(); modal(CHECK, t('msgSent'), t('msgSentTo') + ' ' + name);
    if ($('#mList')) { MSG.tab = 'sent'; msgLoad(); }
  };
}

/* ================= library.js ================= */
// Phase 4: Library  (#/library = sections, #/library/<type> = list). Add data -> pending -> admin approves.
const LIB_TYPES = ['companies', 'technical', 'documents', 'hse', 'reports'];   // reports = PDF outputs of approved offers (phase 8); Track Sheet is a separate read-only view
const LIB = { items: [], loaded: false, tab: 'approved', q: '', stats: null, diag: false, top: 20, sel: null };   // sel: ids ticked for sharing (null = not selecting)
const CHUNK = 2 * 1024 * 1024;   // must be a multiple of 256 KB (Drive resumable upload)
const LIB_EDITABLE = ['TXT', 'CSV', 'DOC', 'DOCX', 'XLS', 'XLSX', 'PPT', 'PPTX', 'PDF'];
const LI = {
  companies: '<path d="M4 21V7l8-4 8 4v14M9 21v-6h6v6M8 10h1M12 10h1M16 10h1"/>',
  technical: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  documents: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
  track: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  hse: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  reports: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M9 13h2v4H9zM13 11h2v6h-2z"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  file: '<path d="M7 3h7l5 5v13H7zM14 3v5h5"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M8 21h8"/>',
  clip: '<path d="M20 11l-8.5 8.5a5 5 0 01-7-7L13 4a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L14 7"/>'
};
const lico = k => `<svg viewBox="0 0 24 24">${LI[k]}</svg>`;
const fmtD = s => s ? new Date(s).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium' }) : '—';
const fmtSize = n => !n ? '' : n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
const libType = () => { const p = location.hash.split('/')[2]; return LIB_TYPES.includes(p) || p === 'track' ? p : ''; };

// ---------- storage summary + Diagnose (admin, library home) ----------
function libStatsHtml(items, open, top) {
  const sum = a => a.reduce((n, x) => n + x.size, 0), size = n => fmtSize(n) || '0 KB';
  const group = (key, label) => [...new Set(items.map(x => x[key]))].map(k => { const a = items.filter(x => x[key] === k); return { k, n: a.length, s: sum(a) }; })
    .sort((a, b) => b.s - a.s).map(g => `<div class="lsline"><span>${esc(label(g.k))}</span><small>${g.n} ${t('items')}</small><b dir="ltr">${size(g.s)}</b></div>`).join('');
  const miss = items.filter(x => x.missing).length;
  const rows = !open ? '' : items.slice().sort((a, b) => b.size - a.size).slice(0, top).map(x => {
    const f = LIB.items.find(i => i.id === x.id); if (!f) return '';
    const meta = `<bdi>${size(x.size)}</bdi> · ${t('lib_' + x.type)} · ${t('addedBy')}: ${esc(f.addedByName)} · ${fmtD(f.addedAt)}`;
    return `<div class="lrow"><a class="lfile" href="${esc(f.url)}" target="_blank" rel="noopener"><span class="lthumb">${lico('file')}</span>
      <span class="lmain"><b>${esc(f.name)}</b><small>${meta}</small>${x.missing ? `<span class="chip bad">${t('stMissing')}</span>` : ''}</span><span class="lext" data-ext="${esc(x.ext)}">${esc(x.ext)}</span></a>
      <div class="lact"><button class="icon-btn lx" data-sdel="${esc(x.id)}" aria-label="${t('del')}">${lico('trash')}</button></div></div>`;
  }).join('');
  return `<div class="card lstats"><h3>${t('stTitle')}</h3><p class="lstotal"><b dir="ltr">${size(sum(items))}</b> · ${items.length} ${t('items')}</p>
    ${miss ? `<p class="hint">${t('stMissing')}: ${miss}</p>` : ''}
    <h4>${t('stBySec')}</h4>${group('type', k => t('lib_' + k))}<h4>${t('stByExt')}</h4>${group('ext', k => k)}
    <button class="btn sm" id="lDiag" aria-expanded="${open}">${t('stDiag')}</button></div>
    ${open ? `<div class="card mlist">${rows || `<div class="empty">${t('libEmpty')}</div>`}${items.length > top ? `<button class="btn sm" id="lMore">${t('stMore')}</button>` : ''}</div>` : ''}`;
}
function libStatsPaint() {
  const box = $('#lStats'); if (!box || !LIB.stats) return;
  box.innerHTML = libStatsHtml(LIB.stats, LIB.diag, LIB.top);
  $('#lDiag').onclick = () => { LIB.diag = !LIB.diag; LIB.top = 20; libStatsPaint(); };
  if ($('#lMore')) $('#lMore').onclick = () => { LIB.top += 20; libStatsPaint(); };
  box.querySelectorAll('[data-sdel]').forEach(b => b.onclick = () => libConfirmDel(b.dataset.sdel));
}
async function libStatsLoad() {
  if (!$('#lStats')) return;
  const r = await api('libStats');
  const box = $('#lStats'); if (!box) return;   // user left the page meanwhile
  if (!r.ok) { box.innerHTML = `<div class="empty">${esc(t(r.error))}</div>`; return; }
  LIB.stats = r.items; libStatsPaint();
}

const libraryOpen = () => location.hash.startsWith('#/library') && !!$('#lAdd');
function libraryPage() {
  const ty = libType();
  if (ty === 'track') return salesPage(true);
  if (!ty) return `<div class="lib"><div class="mhead"><div><h1>${t('library')}</h1><p class="sub" style="margin:2px 0 0">${t('libSub')}</p></div>
      <button class="btn sm" id="lAdd">${lico('plus')} ${t('addData')}</button></div>
    ${gsBar()}
    <div id="lUps"></div>
    <div class="lgrid" id="lGrid">${[...LIB_TYPES, 'track'].map(k => `<a class="lcard" href="#/library/${k}"><span class="lic">${lico(k)}</span><b>${t('lib_' + k)}</b><small id="lc_${k}">&nbsp;</small></a>`).join('')}</div>
    ${S.user.role === 'admin' ? `<div id="lStats"><div class="empty">${t('loading')}</div></div>` : ''}</div>`;
  const adm = S.user.role === 'admin';
  return `<div class="lib"><div class="mhead"><h1>${t('lib_' + ty)}</h1><button class="btn sm" id="lAdd">${lico('plus')} ${t('addData')}</button></div>
    <div class="tabs" id="lTabs"><button data-tab="approved">${t('tabApproved')}</button><button data-tab="pending">${t(adm ? 'tabPending' : 'tabMine')}<b class="cnt" id="lCnt" hidden></b></button></div>
    <input id="lQ" class="lsearch" type="search" placeholder="${t('search')}" value="${esc(LIB.q)}">
    <div id="lUps"></div>
    <div id="lSelBar"></div>
    <div class="card mlist" id="lList"><div class="empty">${t('loading')}</div></div></div>`;
}

function libraryBind() {
  const ty = libType();
  if (ty === 'track') return salesBind();
  $('#lAdd').onclick = () => libAddPop(ty);
  libUpsPaint();
  if (ty) {
    LIB.tab = LIB.want || 'approved'; LIB.want = ''; LIB.sel = null;   // want: set by the global search to open the right tab
    document.querySelectorAll('#lTabs button').forEach(b => b.onclick = () => { LIB.tab = b.dataset.tab; LIB.sel = null; libPaint(); });
    $('#lQ').oninput = e => { LIB.q = e.target.value; libPaint(); };
  }
  if (!ty) gsBind();
  libLoad();
}

async function libLoad() {
  const r = await api('libList');
  if (!$('#lAdd')) return;                       // user left the page meanwhile
  if (!r.ok) { if (r.error === 'auth') return logout(); const l = $('#lList') || $('#lGrid'); if (l) l.innerHTML = `<div class="empty">${esc(t(r.error))}</div>`; return; }
  LIB.items = r.items; LIB.loaded = true; libPaint();
  libStatsLoad();   // only does something on the library home, for the admin
}

function libPaint() {
  if (!LIB.loaded) return;
  const ty = libType(), adm = S.user.role === 'admin';
  if (!ty) {
    LIB_TYPES.forEach(k => {
      const el = $('#lc_' + k); if (!el) return;
      const n = LIB.items.filter(x => x.type === k && x.status === 'approved').length, p = adm ? LIB.items.filter(x => x.type === k && x.status === 'pending').length : 0;
      el.innerHTML = `${n} ${t('items')}${p ? ` · <span class="pn">${p} ${t('pendingN')}</span>` : ''}`;
    });
    return;
  }
  if (!$('#lList')) return;
  const all = LIB.items.filter(x => x.type === ty);
  const approved = all.filter(x => x.status === 'approved'), other = all.filter(x => x.status !== 'approved');
  const pend = other.filter(x => x.status === 'pending').length, c = $('#lCnt'); c.hidden = !pend; c.textContent = pend;
  document.querySelectorAll('#lTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === LIB.tab));
  const q = LIB.q.trim().toLowerCase(), list = (LIB.tab === 'approved' ? approved : other).filter(x => !q || x.name.toLowerCase().includes(q));
  if (LIB.sel) LIB.sel = new Set(approved.filter(x => LIB.sel.has(x.id)).map(x => x.id));   // drop files no longer approved
  $('#lList').innerHTML = list.length ? list.map(libRow).join('') : `<div class="empty">${t('libEmpty')}</div>`;
  libSelBar(approved);
  $('#lList').querySelectorAll('[data-pick]').forEach(c => c.onchange = () => { LIB.sel[c.checked ? 'add' : 'delete'](c.dataset.pick); libSelBar(approved); });
  $('#lList').querySelectorAll('[data-dec]').forEach(b => b.onclick = async () => {
    b.parentNode.querySelectorAll('button').forEach(x => x.disabled = true); const done = busyRow(b.parentNode);
    const r = await api('libDecide', { id: b.dataset.id, approve: b.dataset.dec === '1' });
    if (!r.ok) { done(); return modal(WARN, t('library'), t(r.error) || r.error); }
    libLoad();
  });
  $('#lList').querySelectorAll('[data-rep]').forEach(b => b.onclick = () => libRepPop(b.dataset.rep));
  $('#lList').querySelectorAll('[data-edf]').forEach(b => b.onclick = () => {
    const x = LIB.items.find(i => i.id === b.dataset.edf);
    if (!x) return;
    if (x.ext === 'TXT' || x.ext === 'CSV') libEditPop(x.id); else if (x.ext !== 'PDF') libOfficePop(x.id); else libPdfPop(x.id);   // PDF add page / delete image: steps 10-11
  });
  $('#lList').querySelectorAll('[data-del]').forEach(b => b.onclick = () => libConfirmDel(b.dataset.del));
  $('#lList').querySelectorAll('[data-share]').forEach(b => b.onclick = () => { const x = LIB.items.find(i => i.id === b.dataset.share); if (x) shareLink(x.name, x.url); });
}

// share several approved files in one message (names + links)
function libSelBar(approved) {
  const bar = $('#lSelBar'); if (!bar) return;
  if (LIB.tab !== 'approved' || !approved.length) return (bar.innerHTML = '');
  const n = LIB.sel ? LIB.sel.size : 0;
  bar.innerHTML = LIB.sel
    ? `<button class="btn sm" id="lShareSel" ${n ? '' : 'disabled'}>${t('selShare')} (${n})</button><button class="btn sm ghost" id="lSelOff">${t('cancel')}</button>`
    : `<button class="btn sm ghost" id="lSelOn">${t('selMode')}</button>`;
  if ($('#lSelOn')) $('#lSelOn').onclick = () => { LIB.sel = new Set(); libPaint(); };
  if ($('#lSelOff')) $('#lSelOff').onclick = () => { LIB.sel = null; libPaint(); };
  if ($('#lShareSel')) $('#lShareSel').onclick = () => libShareMany(approved.filter(x => LIB.sel.has(x.id)));
}
async function libShareMany(list) {
  if (!list.length) return;
  const text = list.map(x => x.name + '\n' + x.url).join('\n\n');
  if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); modal(CHECK, t('selCopied'), text); } catch (e) { modal(CHECK, t('share'), text); }
}

function libRow(x) {
  const adm = S.user.role === 'admin', img = /^image\//.test(x.mime);
  const thumb = img ? `<img src="${esc(x.url)}" referrerpolicy="no-referrer" loading="lazy" alt="">` : lico('file');
  const st = x.status === 'pending' ? `<span class="chip wait">${t('stPending')}</span>` : x.status === 'rejected' ? `<span class="chip bad">${t('stRejected')}</span>` : '';
  const meta = `${t('addedBy')}: ${esc(x.addedByName)} · ${t('addedOn')}: ${fmtD(x.addedAt)}${x.status === 'approved' ? ` · ${t('approvedOn')}: ${fmtD(x.approvedAt)}` : ''}${x.size ? ` · ${fmtSize(x.size)}` : ''}`;
  const canDel = adm || x.mine;   // owner or admin, at any status
  const act = (adm && x.status === 'pending' ? `<button class="btn sm" data-dec="1" data-id="${esc(x.id)}">${t('approve')}</button><button class="btn sm no" data-dec="0" data-id="${esc(x.id)}">${t('reject')}</button>` : '')
    + (x.status === 'approved' ? `<button class="icon-btn lx" data-share="${esc(x.id)}" aria-label="${t('share')}">${lico('share')}</button>` : '')
    + (canDel ? `<button class="icon-btn ln" data-rep="${esc(x.id)}" aria-label="${t('repFile')}" title="${t('repFile')}">${lico('swap')}</button>` : '')
    + (canDel && LIB_EDITABLE.includes(x.ext) ? `<button class="icon-btn ln" data-edf="${esc(x.id)}" aria-label="${t('edit')}" title="${t('edit')}">${lico('pen')}</button>` : '')
    + (canDel ? `<button class="icon-btn lx" data-del="${esc(x.id)}" aria-label="${t('del')}">${lico('trash')}</button>` : '');
  const body = `<span class="lthumb">${thumb}</span>
    <span class="lmain"><b>${esc(x.name)}</b><small>${meta}</small>${st}</span><span class="lext" data-ext="${esc(x.ext || 'FILE')}">${esc(x.ext || 'FILE')}</span>`;
  if (LIB.sel && x.status === 'approved') return `<div class="lrow"><label class="lfile lpick"><input type="checkbox" data-pick="${esc(x.id)}" ${LIB.sel.has(x.id) ? 'checked' : ''}>${body}</label></div>`;
  return `<div class="lrow"><a class="lfile" href="${esc(x.url)}" target="_blank" rel="noopener">${body}</a>${act ? `<div class="lact">${act}</div>` : ''}</div>`;
}

function libConfirmDel(id) {
  const x = LIB.items.find(i => i.id === id); if (!x) return;
  const ext = esc(x.ext || 'FILE');
  $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${WARN}</div><h3>${t('del')}</h3><p style="color:var(--mut);margin:8px 0 0">${t('confirmDel')}</p>
    <p style="margin:12px 0 0;overflow-wrap:anywhere"><b dir="auto">${esc(x.name)}</b></p><p style="margin:8px 0 0"><span class="lext" data-ext="${ext}">${ext}</span></p>
    <div class="row2"><button class="btn ghost" id="dC">${t('cancel')}</button><button class="btn no" id="dY">${t('del')}</button></div></div>`;
  openOverlay(closeAll); $('#dC').onclick = closeAll;
  $('#dY').onclick = async () => { $('#dY').disabled = $('#dC').disabled = true; const r = await api('libDelete', { id }); closeAll(); if (!r.ok) return modal(WARN, t('library'), t(r.error) || r.error); libLoad(); };
}

// ---------- read file (images are shrunk client-side to keep uploads light) ----------
const toB64 = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.onerror = rej; r.readAsDataURL(f); });
function shrinkImage(f) {
  return new Promise(res => {
    const im = new Image(); im.onerror = () => res(null);
    im.onload = () => {
      const k = Math.min(1, 2000 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      const cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(im, 0, 0, c.width, c.height);
      res(c.toDataURL('image/jpeg', .85).split(',')[1]);
    };
    im.src = URL.createObjectURL(f);
  });
}

async function prepFile(file) {
  let blob = file, fileName = file.name, mime = file.type || 'application/octet-stream';
  if (/^image\/(jpeg|png|webp|bmp)$/.test(mime)) { const s = await shrinkImage(file); if (s) { blob = await (await fetch('data:image/jpeg;base64,' + s)).blob(); mime = 'image/jpeg'; fileName = fileName.replace(/\.[^.]+$/, '') + '.jpg'; } }
  return { blob, fileName, mime };
}

// ---------- chunked upload: returns { ok, uploadId } ----------
let upSpeed = 150 * 1024;   // bytes per second, a first guess; corrected after every chunk
async function uploadBig(blob, fileName, mime, onPct, alive, replaceId, resume) {
  let uploadId = resume && resume.uploadId, ask = !!uploadId;   // after a refresh: first ask the server how far it got
  if (!uploadId) {
    const st = await api('uploadStart', { fileName, mime, size: blob.size, replaceId });
    if (!st.ok) return st;
    uploadId = st.uploadId; if (resume) resume.onStart(uploadId);
  }
  let offset = 0, fails = 0, shown = 0;
  const show = bytes => { const p = Math.floor(bytes / blob.size * 100); if (p > shown) onPct(shown = Math.min(100, p)); };
  while (alive()) {
    let r, timer;
    if (ask) r = await api('uploadChunk', { uploadId });
    else {
      const data = await toB64(blob.slice(offset, offset + CHUNK)), len = Math.min(CHUNK, blob.size - offset), t0 = Date.now();
      // the server answers only when a chunk is complete, so move the bar by the expected time, never past this chunk
      timer = setInterval(() => show(offset + len * 0.95 * (1 - Math.exp(-2 * (Date.now() - t0) / 1000 * upSpeed / len))), 250);
      try { r = await api('uploadChunk', { uploadId, offset, data }); } finally { clearInterval(timer); }
      if (r.ok) upSpeed = len / Math.max(0.2, (Date.now() - t0) / 1000);
    }
    if (r.ok) {
      if (r.done) { onPct(100); return { ok: true, uploadId }; }
      if (r.next > offset) fails = 0;
      offset = r.next; ask = false; show(offset);
    } else {
      if (['auth', 'expired', 'forbidden', 'notfound'].includes(r.error) || ++fails > 5) return r;
      await new Promise(ok => setTimeout(ok, 2000 * fails)); ask = true;
    }
  }
  return { ok: false, error: 'cancelled' };
}

// ---------- background uploads: the popup closes at once, progress is shown in the library pages ----------
const UPS = [];          // { key, kind: 'add'|'rep', type, name, file, replaceId, pct, state, error, note, token }
const UP_MAX = 3;        // files sent at the same time; the rest wait
// unfinished uploads (with the file itself) are kept in IndexedDB, so a refresh does not lose them
let upDbP;
const upDb = () => upDbP || (upDbP = new Promise((ok, no) => { const q = indexedDB.open('sss_uploads', 1); q.onupgradeneeded = () => q.result.createObjectStore('jobs', { keyPath: 'key' }); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }));
async function upStore(op, arg) {
  try {
    const db = await upDb();
    return await new Promise((ok, no) => { const tx = db.transaction('jobs', 'readwrite'), q = tx.objectStore('jobs')[op](arg); tx.oncomplete = () => ok(q.result); tx.onerror = tx.onabort = () => no(tx.error); });
  } catch (e) { return null; }   // storage blocked or full: the upload still works, it just cannot survive a refresh
}
async function upSave(j) {
  if (!UPS.includes(j) || j.state === 'done') return;
  j.saved = (await upStore('put', { ...j, saved: true })) !== null;
  if (!UPS.includes(j) || j.state === 'done') upStore('delete', j.key);   // cancelled or finished while writing
}
async function upRestore() {
  const all = await upStore('getAll') || [];
  for (const j of all.sort((a, b) => parseFloat(a.key) - parseFloat(b.key))) {
    if (!S.token || j.token !== S.token) { upStore('delete', j.key); continue; }   // another account or an old login
    if (j.state !== 'error') j.state = 'queued';
    UPS.push(j);
  }
  upPump(); libUpsPaint();
}
const upActive = j => ['queued', 'uploading', 'saving'].includes(j.state);
function upAdd(job) {
  const j = { ...job, key: Date.now() + '.' + Math.random().toString(36).slice(2, 8), pct: 0, state: 'queued', error: '', note: '', token: S.token };
  UPS.push(j); upSave(j);
  upPump(); libUpsPaint();
}
function upPump() {
  let n = UPS.filter(j => j.state === 'uploading' || j.state === 'saving').length;
  for (const j of UPS) if (n < UP_MAX && j.state === 'queued') { n++; j.state = 'uploading'; upLocked(j); }
}
function upLocked(j) {   // two open tabs must not send the same file
  if (!navigator.locks) return upRun(j);
  navigator.locks.request('sss_up_' + j.key, { ifAvailable: true }, lock => {
    if (lock) return upRun(j);
    const i = UPS.indexOf(j); if (i > -1) UPS.splice(i, 1); libUpsPaint(); upPump();
  });
}
async function upRun(j) {
  const alive = () => UPS.includes(j) && S.token === j.token;   // cancel or logout stops the upload
  j.state = 'uploading'; j.error = ''; libUpsPaint();
  let r;
  try {
    if (j.file) { Object.assign(j, await prepFile(j.file)); j.file = null; await upSave(j); }
    if (!alive()) return upPump();
    if (j.sent) r = { ok: true, uploadId: j.uploadId };   // the file is already on the server, only the record is left
    else {
      const resumed = !!j.uploadId;
      const send = () => uploadBig(j.blob, j.fileName, j.mime, p => { j.pct = p; upProgress(j); }, alive, j.replaceId,
        { uploadId: j.uploadId, onStart: id => { j.uploadId = id; upSave(j); } });
      r = await send();
      if (resumed && !r.ok && ['expired', 'notfound'].includes(r.error) && alive()) { j.uploadId = null; j.pct = 0; r = await send(); }
    }
    if (!alive()) return upPump();
    if (r.ok && j.kind === 'add') {
      j.sent = true; upSave(j);
      j.state = 'saving'; libUpsPaint();
      let found;
      if (j.asked) {   // the page closed while the record was being saved: look for it before adding it again
        await new Promise(ok => setTimeout(ok, 6000));
        const l = await api('libList');
        if (!l.ok) r = l;
        else found = l.items.find(x => x.mine !== false && x.type === j.type && x.name === j.name && x.size === j.blob.size);
      }
      if (!alive()) return upPump();
      if (found) r = { ok: true, status: found.status };
      else if (r.ok) {
        j.asked = true; await upSave(j);
        if (!alive()) return upPump();
        r = await api('libAdd', { type: j.type, name: j.name, uploadId: j.uploadId });
      }
      if (!alive()) return upPump();
    }
  } catch (e) { r = { ok: false, error: 'net' }; }
  if (!alive()) return upPump();
  if (r.ok) {
    j.state = 'done'; j.blob = null; upStore('delete', j.key);
    if (j.kind === 'rep') j.note = t('repDone') + (j.again ? ' ' + t('repAgain') : '');
    else j.note = t(r.status === 'approved' ? 'libAddedB' : 'libSubB');
    if (libraryOpen()) libLoad();
  } else {
    j.state = 'error'; j.error = r.error;
    if (['expired', 'notfound'].includes(r.error)) { j.uploadId = null; j.sent = j.asked = false; }   // retry starts over
    upSave(j);
  }
  libUpsPaint(); upPump();
}
function upRemove(key) {
  const i = UPS.findIndex(j => j.key === key); if (i < 0) return;
  UPS.splice(i, 1); upStore('delete', key); libUpsPaint(); upPump();
}
const upStatus = j => j.state === 'queued' ? t('upQueued') : j.state === 'saving' ? t('upSaving') : j.state === 'error' ? (t(j.error) || j.error) : j.state === 'done' ? j.note : t('uploading') + ' ' + j.pct + '%';
function libUpsPaint() {
  const box = $('#lUps'); if (!box) return;
  const ty = libType(), list = UPS.filter(j => S.token === j.token && (!ty || j.type === ty));
  box.innerHTML = !list.length ? '' : `<div class="card mlist ups">${list.map(j => `<div class="up ${j.state}" data-up="${j.key}">
      <div class="upmain"><b dir="auto">${esc(j.name)}</b><small role="status">${esc(upStatus(j))}</small></div>
      ${j.state === 'error' ? `<button class="btn sm" data-retry="${j.key}">${t('upRetry')}</button>` : ''}
      ${j.state === 'saving' ? '' : `<button class="icon-btn lx" data-upx="${j.key}" aria-label="${t(upActive(j) ? 'cancel' : 'ok')}">×</button>`}
      ${upActive(j) ? `<progress max="100" value="${j.pct}"></progress>` : ''}</div>`).join('')}</div>`
    + (list.some(upActive) ? `<p class="hint">${t('upKeep')}</p>` : '');
  box.querySelectorAll('[data-upx]').forEach(b => b.onclick = () => upRemove(b.dataset.upx));
  box.querySelectorAll('[data-retry]').forEach(b => b.onclick = () => { const j = UPS.find(u => u.key === b.dataset.retry); if (j) { j.state = 'queued'; upPump(); libUpsPaint(); } });
}
function upProgress(j) {   // update one row only, so the buttons are not rebuilt under the finger
  const row = document.querySelector(`#lUps [data-up="${j.key}"]`); if (!row) return;
  row.querySelector('small').textContent = upStatus(j);
  const bar = row.querySelector('progress'); if (bar) bar.value = j.pct;
}
window.addEventListener('beforeunload', e => { if (UPS.some(j => upActive(j) && !j.saved && S.token === j.token)) { e.preventDefault(); e.returnValue = ''; } });

upRestore();

// ---------- Replace file popup ----------
function libRepPop(id) {
  const x = LIB.items.find(i => i.id === id); if (!x) return;
  let file = null;
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('repFile')}</h3>
    <p style="margin:8px 0 0;overflow-wrap:anywhere"><b dir="auto">${esc(x.name)}</b></p>
    <p style="color:var(--mut);margin:8px 0 0">${t('repNote')}${S.user.role !== 'admin' && x.status !== 'pending' ? ' ' + t('repAgain') : ''}</p>
    <label>${t('chooseFile')}</label>
    <button type="button" class="filebtn" id="rF">${lico('clip')}<span id="rFn">${t('noFile')}</span></button>
    <div class="err" id="rEr"></div>
    <div class="row2"><button class="btn ghost" id="rC">${t('cancel')}</button><button class="btn" id="rS">${t('repFile')}</button></div></div>`;
  openOverlay(closeAll); $('#rC').onclick = closeAll;
  $('#rF').onclick = () => {
    const f = document.createElement('input'); f.type = 'file';
    f.onchange = () => {
      const y = f.files[0]; if (!y) return;
      if (!y.size) { $('#rEr').textContent = t('emptyFile'); return; }
      file = y; $('#rEr').textContent = ''; $('#rFn').textContent = y.name + ' · ' + fmtSize(y.size);
    };
    f.click();
  };
  $('#rS').onclick = () => {
    if (!file) return ($('#rEr').textContent = t('needFile'));
    if (UPS.some(j => j.replaceId === id && upActive(j))) return ($('#rEr').textContent = t('upBusy'));
    closeAll();
    upAdd({ kind: 'rep', type: x.type, name: x.name, file, replaceId: id, again: S.user.role !== 'admin' && x.status !== 'pending' });
  };
}

// ---------- Text editor (TXT / CSV), saved as UTF-8 over the same Drive file ----------
function decodeText(b64) {
  const b = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  const bom = b[0] === 0xEF && b[1] === 0xBB && b[2] === 0xBF;
  const enc = b[0] === 0xFF && b[1] === 0xFE ? 'utf-16le' : b[0] === 0xFE && b[1] === 0xFF ? 'utf-16be' : 'utf-8';
  let text;
  try { text = new TextDecoder(enc, { fatal: true }).decode(b); }
  catch (e) { text = new TextDecoder('windows-1256').decode(b); }   // older Arabic Windows files
  return { text, bom: bom || enc !== 'utf-8', crlf: text.includes('\r\n') };
}

async function libEditPop(id) {
  const x = LIB.items.find(i => i.id === id); if (!x) return;
  const again = S.user.role !== 'admin' && x.status !== 'pending' ? ' ' + t('repAgain') : '';
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('edit')}</h3>
    <p style="margin:8px 0;overflow-wrap:anywhere"><b dir="auto">${esc(x.name)}</b>${again ? `<br><span style="color:var(--mut)">${again}</span>` : ''}</p>
    <textarea id="eT" dir="auto" spellcheck="false" style="width:100%;height:45vh;box-sizing:border-box" disabled>${t('loading')}</textarea>
    <div class="err" id="eEr"></div>
    <div class="row2"><button class="btn ghost" id="eC">${t('cancel')}</button><button class="btn" id="eS" disabled>${t('save')}</button></div></div>`;
  openOverlay(() => {}); $('#eC').onclick = closeAll;   // a tap outside must not throw the edits away
  const area = $('#eT'), btn = $('#eS');
  const r = await api('libReadFile', { id });
  if (!area.isConnected) return;
  if (!r.ok) { area.value = ''; return ($('#eEr').textContent = t(r.error) || r.error); }
  const src = decodeText(r.data);
  area.value = src.text; area.disabled = btn.disabled = false;
  const first = area.value;
  btn.onclick = async () => {
    if (area.value === first) return closeAll();
    if (!area.value) return ($('#eEr').textContent = t('emptyFile'));
    btn.disabled = area.disabled = true; btn.textContent = t('uploading'); $('#eEr').textContent = '';
    const text = src.crlf ? area.value.replace(/\n/g, '\r\n') : area.value;
    const bom = src.bom || (x.ext === 'CSV' && /[^\x00-\x7F]/.test(text));   // Excel needs the BOM to show Arabic
    const mime = r.mime || 'text/plain';
    const up = await uploadBig(new Blob([(bom ? '\uFEFF' : '') + text], { type: mime }), r.fileName, mime, p => btn.textContent = t('uploading') + ' ' + p + '%', () => btn.isConnected, id);
    if (!btn.isConnected) return;
    if (!up.ok) { btn.disabled = area.disabled = false; btn.textContent = t('save'); return ($('#eEr').textContent = t(up.error) || up.error); }
    closeAll(); modal(CHECK, t('edit'), t('saved') + again);
    if ($('#lAdd')) libLoad();
  };
}

// ---------- Office files: edit in Google Docs / Sheets / Slides ----------
async function libOfficePop(id) {
  const x = LIB.items.find(i => i.id === id); if (!x) return;
  const again = S.user.role !== 'admin' && x.status !== 'pending' ? ' ' + t('repAgain') : '';
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('edit')}</h3>
    <p style="margin:8px 0;overflow-wrap:anywhere"><b dir="auto">${esc(x.name)}</b></p>
    <p style="color:var(--mut);margin:8px 0">${t('offNote')}${again}</p>
    <label for="oM">${t('gmail')}</label><input id="oM" type="email" dir="ltr" autocomplete="email" maxlength="100">
    <div class="err" id="oEr"></div><div id="oL"></div>
    <div class="row2"><button class="btn ghost" id="oC">${t('cancel')}</button><button class="btn" id="oS">${t('offOpen')}</button></div></div>`;
  openOverlay(() => {}); $('#oC').onclick = () => { closeAll(); if ($('#lAdd')) libLoad(); };
  const inp = $('#oM'), btn = $('#oS');
  api('libGmail').then(r => { if (r.ok && inp.isConnected && !inp.value) inp.value = r.email; });
  btn.onclick = async () => {
    btn.disabled = inp.disabled = true; $('#oEr').textContent = '';
    const r = await api('libOffice', { id, email: inp.value });
    if (!btn.isConnected) return;
    if (!r.ok) { btn.disabled = inp.disabled = false; return ($('#oEr').textContent = t(r.error) || r.error); }
    // a real link: mobile browsers block window.open after waiting for the server
    $('#oL').innerHTML = `<a class="btn" style="display:block;text-align:center;text-decoration:none;margin:8px 0" href="${esc(r.url)}" target="_blank" rel="noopener">${t('offGo')}</a>`;
    btn.textContent = t('offDone'); btn.disabled = false;
    btn.onclick = async () => {
      btn.disabled = true;
      const f = await api('libOfficeDone', { id });
      if (!btn.isConnected) return;
      if (!f.ok) { btn.disabled = false; return ($('#oEr').textContent = t(f.error) || f.error); }
      closeAll(); modal(CHECK, t('edit'), t('saved') + again);
      if ($('#lAdd')) libLoad();
    };
  };
}

// ---------- PDF page viewer (pdf.js from vendor/, loaded on demand) ----------
let PDFJS = null;
function pdfJs() {
  if (!PDFJS) PDFJS = import('./vendor/pdfjs/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = 'vendor/pdfjs/pdf.worker.min.mjs'; return m; })
    .catch(e => { PDFJS = null; throw e; });
  return PDFJS;
}
async function libPdfBytes(id, onPct, alive) {
  let out = null, offset = 0, fails = 0;
  while (alive()) {
    const r = await api('libReadChunk', { id, offset });
    if (!r.ok) {
      if (['auth', 'forbidden', 'notfound'].includes(r.error) || ++fails > 3) return r;
      await new Promise(ok => setTimeout(ok, 2000 * fails)); continue;
    }
    const part = Uint8Array.from(atob(r.data), c => c.charCodeAt(0));
    if (!part.length) return { ok: false, error: 'pdfBad' };
    if (!out) out = new Uint8Array(r.size);
    out.set(part, offset); offset += part.length; fails = 0; onPct(Math.floor(offset / out.length * 100));
    if (offset >= out.length) return { ok: true, bytes: out, fileName: r.fileName };
  }
  return { ok: false, error: 'cancelled' };
}
async function libPdfPop(id) {
  const x = LIB.items.find(i => i.id === id); if (!x) return;
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('pdfPages')}</h3>
    <p style="margin:8px 0;overflow-wrap:anywhere"><b dir="auto">${esc(x.name)}</b></p>
    <p id="pS" style="color:var(--mut);margin:8px 0">${t('loading')}</p>
    <div id="pG" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;direction:ltr"></div>
    <div id="pI" hidden style="margin-top:14px"></div>
    <div id="pA" hidden style="margin-top:14px">
      <label for="pK">${t('pgAdd')}</label><select id="pK" style="width:100%"><option value="blank">${t('pgBlank')}</option><option value="img">${t('pgImg')}</option><option value="pdf">${t('pgPdf')}</option></select>
      <button type="button" class="filebtn" id="pF" hidden>${lico('clip')}<span id="pFn">${t('noFile')}</span></button>
      <label for="pP">${t('pgWhere')}</label><select id="pP" style="width:100%"></select>
      <div class="err" id="pEr"></div><button class="btn" id="pSv" style="width:100%">${t('pgAdd')}</button></div>
    <div class="row2"><button class="btn ghost" id="pC">${t('cancel')}</button></div></div>`;
  let task = null, watch = null;
  const close = () => { if (watch) watch.disconnect(); if (task) task.destroy(); closeAll(); };
  openOverlay(close); $('#pC').onclick = close;
  const grid = $('#pG'), status = $('#pS'), alive = () => grid.isConnected;
  let got = null, stage = 'download';
  try {
    got = await libPdfBytes(id, p => status.textContent = t('loading') + ' ' + p + '%', alive);
    if (!alive()) return;
    if (!got.ok) return (status.textContent = (t(got.error) || got.error) + ' [download: ' + got.error + ']');
    stage = 'library';
    const lib = await pdfJs(); if (!alive()) return;
    stage = 'open';
    task = lib.getDocument({ data: got.bytes.slice(), wasmUrl: 'vendor/pdfjs/wasm/' });   // pdf.js takes ownership of its copy
    const doc = await task.promise; if (!alive()) return task.destroy();
    status.textContent = t('pdfCount') + ': ' + doc.numPages;
    pdfAddBind(x, got, doc.numPages);
    pdfImgBind(x, got, grid);
    // one page at a time, and only when its box scrolls into view (large files on phones)
    let queue = Promise.resolve();
    const draw = async (box, n) => {
      if (!alive()) return;
      const page = await doc.getPage(n), base = page.getViewport({ scale: 1 });
      const view = page.getViewport({ scale: 220 / base.width }), c = document.createElement('canvas');
      c.width = Math.round(view.width); c.height = Math.round(view.height); c.style.cssText = 'width:100%;display:block';
      await page.render({ canvas: c, canvasContext: c.getContext('2d'), viewport: view }).promise;
      box.replaceChildren(c);
    };
    watch = new IntersectionObserver(list => list.forEach(e => {
      if (!e.isIntersecting) return;
      watch.unobserve(e.target);
      queue = queue.then(() => draw(e.target.firstChild, +e.target.dataset.n)).catch(() => {});
    }), { rootMargin: '200px' });
    for (let n = 1; n <= doc.numPages; n++) {
      const cell = document.createElement('div'); cell.dataset.n = n; cell.style.textAlign = 'center';
      cell.innerHTML = `<div style="min-height:150px;background:#fff;border:1px solid var(--bd);border-radius:8px;overflow:hidden"></div><small>${n}</small>`;
      grid.appendChild(cell); watch.observe(cell);
    }
  } catch (e) {
    console.error('PDF', stage, e);
    if (!alive()) return;
    status.textContent = t(e && e.name === 'PasswordException' ? 'pdfLocked' : 'pdfBad') + ' [' + stage + ': ' + String((e && (e.message || e.name || e.type)) || e).slice(0, 200) + ']';
    // preview failed: adding pages only needs pdf-lib, so still offer it
    if (got && got.ok && !(e && e.name === 'PasswordException') && $('#pA').hidden) {
      try {
        const L = await pdfEditLib(), d = await L.PDFDocument.load(got.bytes);
        if (alive()) pdfAddBind(x, got, d.getPageCount());
      } catch (er) { console.error('PDF pdf-lib', er); }
    }
  }
}

// ---------- PDF: add a blank page, an image, or the pages of another PDF (pdf-lib) ----------
let PDFLIB = null;
function pdfEditLib() {
  if (!PDFLIB) PDFLIB = loadScript('vendor/pdf-lib.min.js').then(() => window.PDFLib).catch(e => { PDFLIB = null; throw e; });
  return PDFLIB;
}
function pdfAddBind(x, got, count) {
  const kind = $('#pK'), pick = $('#pF'), pos = $('#pP'), btn = $('#pSv'); let file = null;
  pos.innerHTML = `<option value="0">${t('pgFirst')}</option>` + Array.from({ length: count }, (_, i) => `<option value="${i + 1}">${t('pgAfter')} ${i + 1}</option>`).join('');
  pos.value = count; $('#pA').hidden = false;
  kind.onchange = () => { file = null; $('#pFn').textContent = t('noFile'); $('#pEr').textContent = ''; pick.hidden = kind.value === 'blank'; };
  pick.onclick = () => {
    const f = document.createElement('input'); f.type = 'file'; f.accept = kind.value === 'img' ? 'image/*' : 'application/pdf,.pdf';
    f.onchange = () => { if (f.files[0]) { file = f.files[0]; $('#pFn').textContent = file.name; $('#pEr').textContent = ''; } };
    f.click();
  };
  btn.onclick = async () => {
    const k = kind.value, at = Number(pos.value), fail = key => { btn.disabled = kind.disabled = pos.disabled = pick.disabled = false; btn.textContent = t('pgAdd'); $('#pEr').textContent = t(key) || key; };
    if (k !== 'blank' && !file) return ($('#pEr').textContent = t('needFile'));
    btn.disabled = kind.disabled = pos.disabled = pick.disabled = true; btn.textContent = t('loading'); $('#pEr').textContent = '';
    let out;
    try {
      const L = await pdfEditLib(), doc = await L.PDFDocument.load(got.bytes);
      const near = doc.getPage(Math.max(0, at - 1)); let { width: w, height: h } = near.getSize();
      if (near.getRotation().angle % 180) [w, h] = [h, w];   // same visible size as the neighbouring page
      if (k === 'blank') doc.insertPage(at, [w, h]);
      else if (k === 'img') {
        const jpg = await shrinkImage(file); if (!jpg) return fail('pgBadImg');
        const img = await doc.embedJpg(jpg), s = Math.min(w / img.width, h / img.height);
        doc.insertPage(at, [w, h]).drawImage(img, { x: (w - img.width * s) / 2, y: (h - img.height * s) / 2, width: img.width * s, height: img.height * s });
      } else {
        const src = await L.PDFDocument.load(await file.arrayBuffer());
        (await doc.copyPages(src, src.getPageIndices())).forEach((p, i) => doc.insertPage(at + i, p));
      }
      out = await doc.save();
    } catch (e) { return fail(/encrypted/i.test(String(e && e.message)) ? 'pdfLocked' : 'pdfBad'); }
    if (!btn.isConnected) return;
    const up = await uploadBig(new Blob([out], { type: 'application/pdf' }), got.fileName, 'application/pdf', p => btn.textContent = t('uploading') + ' ' + p + '%', () => btn.isConnected, x.id);
    if (!btn.isConnected) return;
    if (!up.ok) return fail(up.error);
    const again = S.user.role !== 'admin' && x.status !== 'pending' ? ' ' + t('repAgain') : '';
    closeAll(); modal(CHECK, t('pgAdd'), t('saved') + again);
    if ($('#lAdd')) libLoad();
  };
}

// ---------- PDF: delete images (the object is overwritten by a transparent pixel, so its data leaves the file) ----------
// image refs drawn by a page, including images nested inside form objects
function pdfPageImages(L, doc, page) {
  const out = new Map(), seen = new Set();
  const walk = res => {
    const xo = res && res.lookup(L.PDFName.of('XObject')); if (!xo) return;
    xo.entries().forEach(([, ref]) => {
      if (!(ref instanceof L.PDFRef) || seen.has(ref)) return;
      seen.add(ref);
      const o = doc.context.lookup(ref); if (!o || !o.dict) return;
      const sub = String(o.dict.get(L.PDFName.of('Subtype')));
      if (sub === '/Image') out.set(ref, o); else if (sub === '/Form') walk(o.dict.lookup(L.PDFName.of('Resources')));
    });
  };
  walk(page.node.Resources());
  return out;
}
function pdfBlankImage(L, doc, ref) {
  const ctx = doc.context, old = ctx.lookup(ref), px = { Type: 'XObject', Subtype: 'Image', Width: 1, Height: 1, BitsPerComponent: 8 };
  const masks = ['SMask', 'Mask'].map(k => old.dict.get(L.PDFName.of(k))).filter(m => m instanceof L.PDFRef);
  const mask = ctx.register(ctx.stream(new Uint8Array([0]), Object.assign({ ColorSpace: 'DeviceGray' }, px)));
  ctx.assign(ref, ctx.stream(new Uint8Array([255, 255, 255]), Object.assign({ ColorSpace: 'DeviceRGB', SMask: mask }, px)));
  // drop the old masks too, unless another image still uses them
  masks.forEach(m => {
    const used = ctx.enumerateIndirectObjects().some(([, o]) => o && o.dict && ['SMask', 'Mask'].some(k => o.dict.get(L.PDFName.of(k)) === m));
    if (!used) ctx.delete(m);
  });
}
// preview: a one-page PDF holding only this image, drawn by pdf.js
async function pdfImgPreview(L, pj, doc, ref, o) {
  const w = Number(String(o.dict.lookup(L.PDFName.of('Width')))) || 1, h = Number(String(o.dict.lookup(L.PDFName.of('Height')))) || 1;
  const k = 200 / Math.max(w, h), one = await L.PDFDocument.create(), page = one.addPage([w * k, h * k]);
  const name = page.node.newXObject('Im', L.PDFObjectCopier.for(doc.context, one.context).copy(ref));
  page.pushOperators(L.pushGraphicsState(), L.concatTransformationMatrix(w * k, 0, 0, h * k, 0, 0), L.drawObject(name), L.popGraphicsState());
  const task = pj.getDocument({ data: await one.save(), wasmUrl: 'vendor/pdfjs/wasm/' });
  try {
    const p = await (await task.promise).getPage(1), view = p.getViewport({ scale: 1 }), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(view.width)); c.height = Math.max(1, Math.round(view.height));
    await p.render({ canvas: c, canvasContext: c.getContext('2d'), viewport: view }).promise;
    c.style.cssText = 'max-width:100%;max-height:100px'; return c;
  } finally { task.destroy(); }
}
function pdfImgBind(x, got, grid) {
  const box = $('#pI'); let turn = 0;
  box.hidden = false; box.innerHTML = `<small style="color:var(--mut)">${t('imgHint')}</small>`;
  grid.onclick = async e => {
    const cell = e.target.closest('[data-n]'); if (!cell) return;
    const n = +cell.dataset.n, my = ++turn, live = () => box.isConnected && my === turn;
    box.innerHTML = `<small>${t('loading')}</small>`; box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    try {
      const L = await pdfEditLib(), pj = await pdfJs(), doc = await L.PDFDocument.load(got.bytes);
      const imgs = [...pdfPageImages(L, doc, doc.getPage(n - 1))];
      if (!live()) return;
      if (!imgs.length) return (box.innerHTML = `<small style="color:var(--mut)">${t('imgNone')}</small>`);
      const used = new Map();
      doc.getPages().forEach(p => pdfPageImages(L, doc, p).forEach((o, ref) => used.set(ref, (used.get(ref) || 0) + 1)));
      box.innerHTML = `<b>${t('imgTitle')} ${n}</b><div id="pIL" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;margin:8px 0"></div>
        <div class="err" id="pIE"></div><button class="btn no" id="pID" style="width:100%">${t('imgDel')}</button>`;
      const list = $('#pIL'), btn = $('#pID'), err = $('#pIE'), checks = [];
      for (const [ref, o] of imgs) {
        const item = document.createElement('label');
        item.style.cssText = 'border:1px solid var(--bd);border-radius:8px;padding:6px;text-align:center;background:#8883';
        const c = document.createElement('input'); c.type = 'checkbox'; checks.push([c, ref]);
        let view; try { view = await pdfImgPreview(L, pj, doc, ref, o); } catch (er) { view = document.createTextNode('?'); }
        if (!live()) return;
        const note = document.createElement('small'); note.style.display = 'block';
        if (used.get(ref) > 1) note.textContent = t('imgRepeat') + ' ' + used.get(ref);
        item.append(view, note, c); list.appendChild(item);
      }
      let armed = false;
      list.onchange = () => { armed = false; btn.textContent = t('imgDel'); err.textContent = ''; };
      btn.onclick = async () => {
        const picked = checks.filter(([c]) => c.checked);
        if (!picked.length) return (err.textContent = t('imgPick'));
        if (!armed) { armed = true; btn.textContent = t('imgSure'); return; }   // second tap confirms
        btn.disabled = true; btn.textContent = t('loading');
        const fail = key => { btn.disabled = false; armed = false; btn.textContent = t('imgDel'); err.textContent = t(key) || key; };
        let out;
        try {
          const fresh = await L.PDFDocument.load(got.bytes);
          picked.forEach(([, ref]) => pdfBlankImage(L, fresh, L.PDFRef.of(ref.objectNumber, ref.generationNumber)));
          out = await fresh.save();
        } catch (er) { return fail('pdfBad'); }
        const up = await uploadBig(new Blob([out], { type: 'application/pdf' }), got.fileName, 'application/pdf', p => btn.textContent = t('uploading') + ' ' + p + '%', () => btn.isConnected, x.id);
        if (!btn.isConnected) return;
        if (!up.ok) return fail(up.error);
        const again = S.user.role !== 'admin' && x.status !== 'pending' ? ' ' + t('repAgain') : '';
        closeAll(); modal(CHECK, t('imgDel'), t('saved') + again);
        if ($('#lAdd')) libLoad();
      };
    } catch (er) { if (live()) box.innerHTML = `<small>${t(/encrypted/i.test(String(er && er.message)) ? 'pdfLocked' : 'pdfBad')}</small>`; }
  };
}

// ---------- Add data popup ----------
function libAddPop(pre) {
  const TYPES = LIB_TYPES.map(k => ({ v: k, l: t('lib_' + k) })); let file = null;
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('addData')}</h3>
    <label>${t('docType')}</label>${ddHTML('aT', TYPES, pre || '', t('pickType'))}
    <label for="aNm">${t('docName')}</label><input id="aNm" maxlength="120" autocomplete="off">
    <label>${t('chooseFile')}</label>
    <button type="button" class="filebtn" id="aF">${lico('clip')}<span id="aFn">${t('noFile')}</span></button>
    <div class="err" id="aEr"></div>
    <div class="row2"><button class="btn ghost" id="aC">${t('cancel')}</button><button class="btn" id="aS2">${t('submit')}</button></div></div>`;
  openOverlay(closeAll); $('#aC').onclick = closeAll; ddBind('aT', TYPES);
  $('#aF').onclick = () => {
    const f = document.createElement('input'); f.type = 'file';
    f.onchange = () => {
      const x = f.files[0]; if (!x) return;
      if (!x.size) { $('#aEr').textContent = t('emptyFile'); return; }
      file = x; $('#aEr').textContent = ''; $('#aFn').textContent = x.name + ' · ' + fmtSize(x.size);
      if (!$('#aNm').value.trim()) $('#aNm').value = x.name.replace(/\.[^.]+$/, '').slice(0, 120);
    };
    f.click();
  };
  $('#aS2').onclick = () => {
    const type = $('#aT').dataset.v, name = $('#aNm').value.trim();
    if (!type || !name) return ($('#aEr').textContent = t('req'));
    if (!file) return ($('#aEr').textContent = t('needFile'));
    closeAll();
    upAdd({ kind: 'add', type, name, file });
  };
}

/* ================= sales.js ================= */
// Phase 5: Sales pipeline (My Hub for sales/admin) + read-only Track Sheet in Library
const OPP = { items: [], loaded: false, stage: '', q: '', ro: false };
const STAGES = [['lead', '#6b7a99'], ['first', '#3b82c4'], ['meeting', '#8b5cf6'], ['proposal', '#d9822b'], ['negotiation', '#e0a800'], ['won', '#3f9d1f'], ['lost', '#e5484d'], ['hold', '#8a8f98']];
const STAGE_COLOR = Object.fromEntries(STAGES);
const PRIS = ['high', 'medium', 'low', 'none'];
const LOCK = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const isSalesUser = () => S.user && (S.user.role === 'sales' || S.user.role === 'admin');
const fmtDay = s => s ? new Date(s + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium' }) : '—';

function salesPage(ro) {
  OPP.ro = !!ro;
  return `<div class="sales"><div class="mhead"><div><h1>${t(ro ? 'lib_track' : 'hub')}</h1><p class="sub" style="margin:2px 0 0">${t('oSub')}</p></div>
    ${ro ? '' : `<button class="btn sm" id="oNew">${lico('plus')} ${t('oNew')}</button>`}</div>
    ${ro ? '' : gsBar()}
    <div class="osum" id="oSum"></div>
    <input id="oQ" class="lsearch" type="search" placeholder="${t('oSearch')}" value="${esc(OPP.q)}">
    <div class="olist" id="oList"><div class="empty card">${t('loading')}</div></div></div>`;
}
function salesBind() {
  if (!$('#oList')) return;
  OPP.stage = ''; OPP.loaded = false;
  if ($('#oNew')) $('#oNew').onclick = () => oppPop(null);
  $('#oQ').oninput = e => { OPP.q = e.target.value; oppPaint(); };
  gsBind();
  oppLoad();
}
async function oppLoad() {
  const r = await api('oppList');
  if (!$('#oList')) return;
  if (!r.ok) { if (r.error === 'auth') return logout(); $('#oList').innerHTML = `<div class="empty card">${esc(t(r.error) || r.error)}</div>`; return; }
  OPP.items = r.items; OPP.loaded = true; oppPaint();
  if (OPP.openId) { const o = OPP.items.find(x => x.id === OPP.openId); OPP.openId = ''; if (o) oppPop(o); }
}
function oppPaint() {
  if (!OPP.loaded || !$('#oList')) return;
  const cnt = k => OPP.items.filter(o => o.stage === k).length;
  $('#oSum').innerHTML = `<button class="ochip ${OPP.stage ? '' : 'on'}" data-s=""><b>${OPP.items.length}</b>${t('all')}</button>` +
    STAGES.map(([k, c]) => `<button class="ochip ${OPP.stage === k ? 'on' : ''}" data-s="${k}" style="--sc:${c}"><b>${cnt(k)}</b>${t('st_' + k)}</button>`).join('');
  $('#oSum').querySelectorAll('.ochip').forEach(b => b.onclick = () => { OPP.stage = OPP.stage === b.dataset.s ? '' : b.dataset.s; oppPaint(); });
  const q = OPP.q.trim().toLowerCase();
  const list = OPP.items.filter(o => (!OPP.stage || o.stage === OPP.stage) && (!q || [o.company, o.keyPerson, o.service, o.phone, o.email].some(v => String(v || '').toLowerCase().includes(q))));
  $('#oList').innerHTML = list.length ? list.map(oppRow).join('') : `<div class="empty card">${t('oEmpty')}</div>`;
  $('#oList').querySelectorAll('.orow').forEach(r => r.onclick = e => !e.target.closest('a,button') && oppPop(OPP.items.find(o => o.id === r.dataset.id)));
  $('#oList').querySelectorAll('[data-share]').forEach(b => b.onclick = () => oppShareGo(OPP.items.find(o => o.id === b.dataset.share), b).then(() => b.classList.add('on')));
  $('#oList').querySelectorAll('.orow a').forEach(a => a.onclick = e => e.stopPropagation());
}
function oppRow(o) {
  const pri = o.priority && o.priority !== 'none' ? `<span class="pri p-${o.priority}">${t('pr_' + o.priority)}</span>` : '';
  const contact = [o.keyPerson && esc(o.keyPerson), o.phone && `<a href="tel:${esc(o.phone)}">${esc(o.phone)}</a>`, o.email && `<a href="mailto:${esc(o.email)}">${esc(o.email)}</a>`].filter(Boolean).join(' · ');
  return `<div class="orow" data-id="${esc(o.id)}" style="--sc:${STAGE_COLOR[o.stage] || '#888'}">
    <div class="otop"><b>${esc(o.company)}</b><span class="chip st">${t('st_' + o.stage)}</span></div>
    ${contact ? `<div class="osub">${contact}</div>` : ''}${o.service ? `<div class="osvc">${esc(o.service)}</div>` : ''}${o.activity ? `<div class="osub">${esc(o.activity)}</div>` : ''}
    ${o.visitDate || o.commitDate || o.mapUrl ? `<div class="ovis">${o.visitDate ? `<span class="vchip ${dayDiff(o.visitDate) >= 0 ? 'up' : ''}">${VIC.cal} ${t('remVisit')}: ${fmtDay(o.visitDate)}${o.visitTime ? ' · ' + fmtTime(o.visitTime) : ''}</span>` : ''}${o.mapUrl ? `<a class="vchip map" href="${esc(o.mapUrl)}" target="_blank" rel="noopener">${GPIN} ${esc(o.location || t('mpOpenIn'))}</a>` : ''}${o.commitDate ? `<span class="vchip c ${dayDiff(o.commitDate) <= 1 && dayDiff(o.commitDate) >= 0 ? 'hot' : ''}">⚑ ${esc(o.commitWhat || t('oCommitH'))}: ${fmtDay(o.commitDate)}${o.commitTime ? ' · ' + fmtTime(o.commitTime) : ''}</span>` : ''}</div>` : ''}
    <div class="ometa">${pri}<span>${t('oLast')}: ${fmtDay(o.lastContact)}</span>${o.source !== 'manual' ? `<span class="olock" title="${t('oLocked')}">${LOCK}${t('src_' + o.source)}</span>` : ''}<span class="oown">${esc(o.ownerName || '')}</span><button type="button" class="oshare ${o.shared ? 'on' : ''}" data-share="${esc(o.id)}" aria-label="${t('share')}" title="${t(o.shared ? 'shShared' : 'share')}">${SHARE_IC}</button></div>
    ${o.notes ? `<div class="onote">${esc(o.notes)}</div>` : ''}</div>`;
}

// ---------- add / edit / view popup ----------
function oppPop(o) {
  const isNew = !o, ro = !isNew && (OPP.ro || !o.canEdit), full = isNew || o.fullEdit;
  const stOpts = STAGES.map(([k]) => ({ v: k, l: t('st_' + k) }));
  const prOpts = [{ v: 'auto', l: t('pr_auto') }, ...PRIS.map(k => ({ v: k, l: t('pr_' + k) }))];
  const stage = o ? o.stage : 'lead', pri = o && o.priMan ? o.priority : 'auto';
  const inp = (id, label, val, extra = '', dis = false) => `<label for="${id}">${label}</label><input id="${id}" value="${esc(val || '')}" ${extra} ${dis ? 'disabled' : ''}>`;
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t(isNew ? 'oNew' : ro ? 'oView' : 'oEdit')}</h3>
    ${!isNew ? `<button type="button" class="btn ghost sm oshbtn" id="oSh">${SHARE_IC} ${t('share')}</button>` : ''}
    ${!isNew && o.source !== 'manual' ? `<div class="chip wait" style="margin-top:6px">${LOCK} ${t('oLockedHint')}</div>` : ''}
    ${inp('oCo', t('oCompany'), o && o.company, 'maxlength="120" autocomplete="off"', ro || !full)}
    ${inp('oKp', t('oKey'), o && o.keyPerson, 'maxlength="80" autocomplete="off"', ro)}
    ${inp('oPh', t('phone'), o && o.phone, 'inputmode="tel" maxlength="11"', ro)}
    ${inp('oEm', t('oEmail'), o && o.email, 'type="email" maxlength="80" autocapitalize="off"', ro)}
    ${inp('oSv', t('oService'), o && o.service, 'maxlength="200" autocomplete="off"', ro || !full)}
    ${inp('oAc', t('oActivity'), o && o.activity, 'maxlength="200" autocomplete="off"', ro)}
    ${inp('oLo', t('oLocation'), o && o.location, 'maxlength="160" autocomplete="off"', ro)}<div id="mapW"></div>
    <label for="oNd">${t('oNeeds')}</label><textarea id="oNd" rows="2" maxlength="1000" ${ro ? 'disabled' : ''}>${esc(o ? o.needs || '' : '')}</textarea>
    <div class="osec"><h4>${VIC.cal} ${t('oVisitH')}</h4><div class="row2"><div style="flex:1.4">${inp('oVd', t('oVisitDate'), o && o.visitDate, 'type="date"', ro)}</div><div style="flex:1">${inp('oVt', t('oVisitTime'), o && o.visitTime, 'type="time"', ro)}</div></div>
      ${o && o.reportId ? `<a class="lnk" href="#/report/${esc(o.reportId)}">${lico('file')} ${t('oVisitRep')}</a>` : ''}</div>
    <div class="osec"><h4>${t('oCommitH')}</h4>${inp('oCw', t('oCommitWhat'), o && o.commitWhat, 'maxlength="120" autocomplete="off"', ro)}
      <div class="row2"><div style="flex:1.4">${inp('oCd', t('oCommitDate'), o && o.commitDate, 'type="date"', ro)}</div><div style="flex:1">${inp('oCt', t('oVisitTime'), o && o.commitTime, 'type="time"', ro)}</div></div></div>
    <label>${t('oStage')}</label>${ddHTML('oSt', stOpts, stage)}
    <label>${t('oPri')}</label>${ddHTML('oPr', prOpts, pri)}
    ${inp('oLc', t('oLast'), o && o.lastContact, 'type="date"', ro)}
    <label for="oNt">${t('oNotes')}</label><textarea id="oNt" rows="3" maxlength="600" ${ro ? 'disabled' : ''}>${esc(o ? o.notes : '')}</textarea>
    <div class="err" id="oEr"></div>
    <div class="row2"><button class="btn ghost" id="oC">${t(ro ? 'close' : 'cancel')}</button>${ro ? '' : `<button class="btn" id="oS">${t('save')}</button>`}</div>
    ${!isNew && o.canDel ? `<button class="btn no" id="oD" style="margin-top:10px">${t('del')}</button>` : ''}</div>`;
  openOverlay(closeAll); $('#oC').onclick = closeAll;
  const mp = { mapUrl: (o && o.mapUrl) || '', mapLL: (o && o.mapLL) || '' }; mapField($('#mapW'), mp, ro);
  if ($('#oSh')) $('#oSh').onclick = () => oppShareGo(o, $('#oSh'));
  ddBind('oSt', stOpts); ddBind('oPr', prOpts);
  $('#modalHost').querySelectorAll('a[href^="#/"]').forEach(a => a.addEventListener('click', () => setTimeout(closeAll, 0)));
  if (ro) { $('#oSt').disabled = $('#oPr').disabled = true; return; }
  $('#oS').onclick = async () => {
    const data = { company: $('#oCo').value, keyPerson: $('#oKp').value, phone: $('#oPh').value, email: $('#oEm').value, service: $('#oSv').value, stage: $('#oSt').dataset.v, priority: $('#oPr').dataset.v, lastContact: $('#oLc').value, notes: $('#oNt').value,
      activity: $('#oAc').value, location: $('#oLo').value, needs: $('#oNd').value, visitDate: $('#oVd').value, visitTime: $('#oVt').value, commitWhat: $('#oCw').value, commitDate: $('#oCd').value, commitTime: $('#oCt').value, mapUrl: mp.mapUrl, mapLL: mp.mapLL };
    if (!data.company.trim()) return ($('#oEr').textContent = t('oNeedCo'));
    if (data.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email.trim())) return ($('#oEr').textContent = t('oBadEmail'));
    btnBusy($('#oS'), true); $('#oEr').textContent = '';
    const r = await api(isNew ? 'oppAdd' : 'oppUpdate', isNew ? data : { id: o.id, ...data });
    if (!r.ok) { btnBusy($('#oS'), false); return ($('#oEr').textContent = t(r.error) || r.error); }
    closeAll(); oppLoad(); loadNotifs(); if (data.visitDate) visitsCount();
  };
  if ($('#oD')) $('#oD').onclick = () => {
    $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${WARN}</div><h3>${t('del')}</h3><p style="color:var(--mut);margin:8px 0 0">${t('confirmDel')}</p>
      <div class="row2"><button class="btn ghost" id="dC">${t('cancel')}</button><button class="btn no" id="dY">${t('del')}</button></div></div>`;
    $('#dC').onclick = closeAll;
    $('#dY').onclick = async () => { $('#dY').disabled = true; const r = await api('oppDelete', { id: o.id }); closeAll(); if (!r.ok) return modal(WARN, t('hub'), t(r.error) || r.error); oppLoad(); };
  };
}

/* ===== tech.js ===== */
const EQ = ['piping', 'vessels', 'hx', 'psv', 'other'], TR_ST = ['draft', 'review', 'issued'], METHS = ['VT', 'MT', 'UT', 'PT', 'RT', 'Borescope'];
const isTech = () => S.user && S.user.role === 'technical';
const TR = { items: [], loaded: false, q: '', photos: [], cur: null };
const eqLabel = r => r.equipType === 'other' && r.equipOther ? r.equipOther : r.equipType ? t('eq_' + r.equipType) : '—';
const IN_COLS = [['component', 'in_component'], ['material', 'in_material'], ['dim', 'in_dim'], ['indication', 'in_ind'], ['history', 'in_hist']];
const WP_COLS = [['title', 'wp_title'], ['desc', 'wp_desc']], DI_COLS = [['finding', 'di_finding'], ['action', 'di_action']], IT_COLS = [['point', 'itp_point'], ['type', 'itp_type', ['hold', 'witness', 'review']]];

function trRow(cols, v = {}) {
  return `<div class="trow"><button type="button" class="trx" aria-label="x">×</button>${cols.map(([k, l, sel]) => sel
    ? ddHTML('', sel.map(o => ({ v: o, l: t('itp_' + o) })), v[k] || sel[0]).replace('id=""', `data-k="${k}"`)
    : `<input data-k="${k}" maxlength="200" placeholder="${esc(t(l))}" value="${esc(v[k] || '')}">`).join('')}</div>`;
}
function trRowsHTML(id, cols, rows) { return `<div class="trows" id="${id}">${(rows && rows.length ? rows : [{}]).map(v => trRow(cols, v)).join('')}</div><button type="button" class="btn ghost sm tradd" data-for="${id}">+ ${t('trAddRow')}</button>`; }
function trRowsBind(id, cols) {
  const box = $('#' + id);
  box.onclick = e => {
    const dd = e.target.closest('.dd-btn[data-k]'); if (dd) { const c = cols.find(x => x[0] === dd.dataset.k); return ddOpen(dd, c[2].map(o => ({ v: o, l: t('itp_' + o) }))); }
    if (e.target.classList.contains('trx')) { e.target.closest('.trow').remove(); if (!box.children.length) box.insertAdjacentHTML('beforeend', trRow(cols)); } };
  document.querySelector(`.tradd[data-for="${id}"]`).onclick = () => { if (box.children.length < 20) box.insertAdjacentHTML('beforeend', trRow(cols)); };
}
const trRowsGet = id => [...$('#' + id).children].map(r => Object.fromEntries([...r.querySelectorAll('[data-k]')].map(i => [i.dataset.k, (i.dataset.v ?? i.value).trim()]))).filter(o => Object.entries(o).some(([k, v]) => k !== 'type' && v));

// photo ≤ ~480KB (JPEG, shrinks size/quality until it fits)
function shrinkTo500(f) {
  return new Promise(res => {
    const im = new Image(); im.onerror = () => res(null);
    im.onload = () => {
      let side = Math.min(1600, Math.max(im.width, im.height)), q = .8, out = '';
      for (let i = 0; i < 8; i++) {
        const k = side / Math.max(im.width, im.height), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        const cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(im, 0, 0, c.width, c.height);
        out = c.toDataURL('image/jpeg', q).split(',')[1];
        if (out.length * .75 <= 480000) break; q = Math.max(.5, q - .08); side = Math.round(side * .85);
      }
      res(out);
    };
    im.src = URL.createObjectURL(f);
  });
}
function trPhotosPaint() {
  $('#trPh').innerHTML = TR.photos.map((p, i) => `<div class="tph"><img src="${p.url ? esc(p.url) : 'data:image/jpeg;base64,' + p.b64}" alt=""><input data-i="${i}" maxlength="200" placeholder="${esc(t('trPhotoDesc'))}" value="${esc(p.desc)}"><button type="button" class="btn no sm" data-x="${i}" style="margin:6px;width:calc(100% - 12px)">${t('del')}</button></div>`).join('');
  $('#trPh').querySelectorAll('input').forEach(i => i.oninput = () => TR.photos[i.dataset.i].desc = i.value);
  $('#trPh').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { TR.photos.splice(b.dataset.x, 1); trPhotosPaint(); });
}

// ---------- hub list (technical) ----------
function techPage() {
  return `<div class="sales"><div class="mhead"><div><h1>${t('hub')}</h1><p class="sub" style="margin:2px 0 0">${t('trSub')}</p></div>
    <button class="btn sm" id="trNew">${lico('plus')} ${t('trNew')}</button></div>
    <div class="olist" id="trReqs"></div><input id="trQ" class="lsearch" type="search" placeholder="${t('trSearch')}" value="${esc(TR.q)}"><div class="olist" id="trList"><div class="empty card">${t('loading')}</div></div></div>`;
}
async function techBind() {
  $('#trNew').onclick = () => (location.hash = '#/report/new');
  $('#trQ').oninput = e => { TR.q = e.target.value; trPaint(); };
  techReqs();
  const r = await api('trList'); if (!$('#trList')) return;
  if (!r.ok) { if (r.error === 'auth') return logout(); $('#trList').innerHTML = `<div class="empty card">${esc(t(r.error) || r.error)}</div>`; return; }
  TR.items = r.items; TR.loaded = true; trPaint();
}
function trPaint() {
  if (!$('#trList')) return; const q = TR.q.trim().toLowerCase();
  const vis = r => r.oppId && r.status !== 'issued';
  const list = TR.items.filter(r => !q || [r.client, r.plant, r.ref, r.createdByName].some(v => String(v || '').toLowerCase().includes(q)))
    .sort((a, b) => (vis(b) - vis(a)) || (vis(a) && vis(b) ? (a.visitDate < b.visitDate ? -1 : 1) : 0));
  $('#trList').innerHTML = list.length ? list.map(r => `<div class="orow ${vis(r) ? 'hl' : ''}" data-id="${esc(r.id)}" style="--sc:${vis(r) ? '#d9822b' : 'var(--g)'}"><div class="otop"><b>${esc(r.client)}</b><span class="chip st">${t('stat_' + r.status)}</span></div>
    ${vis(r) ? `<div class="ovis"><span class="vchip up">${VIC.cal} ${t('visitHl')}: ${whenLbl(r.visitDate)} · ${fmtDay(r.visitDate)}${r.visitTime ? ' · ' + fmtTime(r.visitTime) : ''}</span><a class="btn sm" href="#/report/edit/${esc(r.id)}">${t('wkFinish')}</a></div>` : ''}
    <div class="osub">${[r.ref, r.ref || r.rev !== '00' ? t('trRev') + ' ' + esc(r.rev || '0') : '', r.plant].filter(Boolean).map(esc).join(' · ') || '—'}</div>${r.equipType ? `<div class="osvc">${esc(eqLabel(r))}</div>` : ''}
    <div class="ometa"><span>${fmtDay(r.date)}</span><span class="oown">${esc(r.createdByName)}</span></div></div>`).join('') : `<div class="empty card">${t('trEmpty')}</div>`;
  $('#trList').querySelectorAll('.orow').forEach(el => el.onclick = e => { if (!e.target.closest('a')) location.hash = '#/report/' + el.dataset.id; });
}

// ---------- report page: new form / read-only view ----------
function reportPage() {
  const id = location.hash.split('/')[2];
  if (id === 'new') return (isTech() || S.user.role === 'admin') ? trForm((draftGet(trKey()) || {}).data) : `<div class="card"><p class="soon">${t('forbidden')}</p></div>`;
  if (id === 'edit') return `<div id="trEditBox"><div class="card"><div class="empty">${t('loading')}</div></div></div>`;
  return `<div class="card" id="trView"><div class="empty">${t('loading')}</div></div>`;
}
function reportBind() {
  const id = location.hash.split('/')[2];
  if (id === 'new') { TR.reqId = location.hash.split('/')[3] || ''; return $('#trSend') && trFormBind(); }   // trFormBind handles drafts
  if (id === 'edit') return trEditLoad(location.hash.split('/')[3]);
  trViewLoad(id);
}
async function trEditLoad(id) {
  const r = await api('trGet', { id }); if (!$('#trEditBox')) return;
  if (!r.ok || !r.item.canEdit) { if (r.error === 'auth') return logout(); $('#trEditBox').innerHTML = `<div class="card"><div class="empty">${esc(t(r.ok ? 'forbidden' : r.error) || r.error)}</div></div>`; return; }
  const dr = draftGet('report:edit:' + id); $('#trEditBox').innerHTML = trForm(dr ? { ...dr.data, id: r.item.id } : r.item); TR.reqId = ''; trFormBind();
}
// x = existing report when editing (#/report/edit/<id>), undefined for a new one
// draft key of the report form on screen: report:new[:<reqId>] or report:edit:<id>
const trKey = () => { const p = location.hash.split('/'); return p[2] === 'edit' ? 'report:edit:' + p[3] : 'report:new' + (p[3] ? ':' + p[3] : ''); };
function trForm(x) {
  TR.photos = x ? (x.photos || []).map(p => p.b64 ? { b64: p.b64, desc: p.desc || '' } : { url: p.url, desc: p.desc || '' }) : []; TR.editId = x && x.id ? x.id : '';
  const V = k => x ? esc(x[k] || '') : '';
  const eq = EQ.map(k => ({ v: k, l: t('eq_' + k) })), st = TR_ST.map(k => ({ v: k, l: t('stat_' + k) }));
  const f = (id, l, extra = '', val = '') => `<label for="${id}">${t(l)}</label><input id="${id}" maxlength="120" autocomplete="off" value="${val}" ${extra}>`;
  const ta = (id, l, n = 3000, val = '') => `<label for="${id}">${t(l)}</label><textarea id="${id}" rows="3" maxlength="${n}">${val}</textarea>`;
  return `<div class="card trf"><h1>${t(TR.editId ? 'trEdit' : 'trNew')}</h1>
    ${f('trCl', 'trClient', '', V('client'))}${f('trPl', 'trPlant', '', V('plant'))}${f('trRf', 'trRef', '', V('ref'))}${f('trRv', 'trRev', '', x ? V('rev') : '00')}
    <label for="trDt">${t('trDate')}</label><input id="trDt" type="date" value="${x ? V('date') : new Date().toISOString().slice(0, 10)}">
    <label>${t('trStatus')}</label>${ddHTML('trSt', st, x ? x.status : 'draft')}
    <label>${t('trEquip')}</label>${ddHTML('trEq', eq, x ? x.equipType : '', t('pickType'))}<div id="trOtW" ${x && x.equipType === 'other' ? '' : 'hidden'}>${f('trOt', 'trOther', '', V('equipOther'))}</div>
    ${ta('trOb', 'trObj', 3000, V('objective'))}
    <div class="trsec"><h3>${t('trInputs')}</h3>${trRowsHTML('trIn', IN_COLS, x && x.inputs)}</div>
    ${ta('trHy', 'trHyp', 3000, V('hypotheses'))}
    <div class="trsec"><h3>${t('trWp')}</h3>${trRowsHTML('trWp', WP_COLS, x && x.wps)}</div>
    ${ta('trOp', 'trOpt', 2000, V('optional'))}
    <div class="trsec"><h3>${t('trMeth')}</h3><div class="tchk">${METHS.map(m => `<label><input type="checkbox" value="${m}" ${x && (x.methods || []).includes(m) ? 'checked' : ''}>${m}</label>`).join('')}</div>${ta('trMn', 'trMethNotes', 1000, V('methNotes'))}</div>
    <div class="trsec"><h3>${t('trDisp')}</h3>${trRowsHTML('trDi', DI_COLS, x && x.disp)}</div>
    <div class="trsec"><h3>${t('trItp')}</h3>${trRowsHTML('trIt', IT_COLS, x && x.itp)}</div>
    <div class="trsec"><h3>${t('trPhotos')}</h3><div class="tgrid" id="trPh"></div><input type="file" id="trFile" accept="image/*" multiple hidden>
      <button type="button" class="btn ghost sm tradd" id="trAddPh">${lico('plus')} ${t('trAddPhoto')}</button></div>
    <div class="err" id="trEr"></div><button class="btn" id="trSend">${t(TR.editId ? 'saveChanges' : 'trSubmit')}</button></div>`;
}
function trFormBind() {
  const eq = EQ.map(k => ({ v: k, l: t('eq_' + k) })), st = TR_ST.map(k => ({ v: k, l: t('stat_' + k) }));
  ddBind('trSt', st); ddBind('trEq', eq, v => { $('#trOtW').hidden = v !== 'other'; });
  const eb = $('#trEq'); new MutationObserver(() => ($('#trOtW').hidden = eb.dataset.v !== 'other')).observe(eb, { attributes: true, attributeFilter: ['data-v'] });
  [['trIn', IN_COLS], ['trWp', WP_COLS], ['trDi', DI_COLS], ['trIt', IT_COLS]].forEach(([id, c]) => trRowsBind(id, c));
  if (TR.photos.length) trPhotosPaint();
  $('#trAddPh').onclick = () => $('#trFile').click();
  $('#trFile').onchange = async e => {
    for (const f of [...e.target.files]) { if (TR.photos.length >= 8) break; const b = await shrinkTo500(f); if (b) TR.photos.push({ b64: b, desc: '' }); }
    e.target.value = ''; trPhotosPaint();
  };
  if (TR.reqId) api('reqList').then(r => { const q = r.ok && r.items.find(x => x.id === TR.reqId); if (!q || !$('#trCl')) return;   // report requested by financial: prefill
    if (!$('#trCl').value) $('#trCl').value = q.company; if (!$('#trPl').value) $('#trPl').value = q.plant || ''; if (!$('#trOb').value) $('#trOb').value = q.work; });
  const v = id => $('#' + id).value.trim(), key = trKey();
  const collect = () => ({ client: v('trCl'), plant: v('trPl'), ref: v('trRf'), rev: v('trRv'), date: v('trDt'), status: $('#trSt').dataset.v, equipType: $('#trEq').dataset.v, equipOther: v('trOt'),
    objective: v('trOb'), inputs: trRowsGet('trIn'), hypotheses: v('trHy'), wps: trRowsGet('trWp'), optional: v('trOp'),
    methods: [...document.querySelectorAll('.tchk input:checked')].map(i => i.value), methNotes: v('trMn'), disp: trRowsGet('trDi'), itp: trRowsGet('trIt'), photos: TR.photos.map(p => ({ ...p })) });
  const route = location.hash;
  if (draftGet(key)) draftNote($('.trf'), key);
  draftWatch($('.trf'), key, d => ({ label: d.client || t('trNew'), route }), collect);
  $('#trSend').onclick = async () => {
    const er = $('#trEr');
    if (!v('trCl') || !v('trOb') || !$('#trEq').dataset.v) return (er.textContent = t('trNeed'));
    er.textContent = ''; $('#trSend').disabled = true; loading(true);
    const data = { ...collect(), photos: TR.photos.filter(p => p.b64).map(p => ({ data: p.b64, desc: p.desc })), keep: TR.photos.filter(p => p.url).map(p => ({ url: p.url, desc: p.desc })), reqId: TR.reqId || '' };
    const editing = TR.editId; if (editing) data.id = editing;
    const r = await api(editing ? 'trUpdate' : 'trAdd', data); loading(false);
    if (!r.ok) { $('#trSend').disabled = false; return (er.textContent = t(r.error) || r.error); }
    draftDel(key); TR.photos = []; TR.editId = ''; location.hash = editing ? '#/report/' + editing : '#/hub';
  };
}
async function trViewLoad(id) {
  const r = await api('trGet', { id }); if (!$('#trView')) return;
  if (!r.ok) { if (r.error === 'auth') return logout(); $('#trView').innerHTML = `<div class="empty">${esc(t(r.error) || r.error)}</div>`; return; }
  const x = r.item, dl = (l, v) => v ? `<dt>${t(l)}</dt><dd>${esc(v)}</dd>` : '';
  const tbl = (title, rows, cols) => rows && rows.length ? `<div class="trsec"><h3>${t(title)}</h3>${rows.map((o, i) => `<div class="trow ro">${cols.map(([k, l]) => o[k] ? `<div><small>${t(l)}</small>${esc(k === 'type' ? t('itp_' + o[k]) : o[k])}</div>` : '').join('')}</div>`).join('')}</div>` : '';
  $('#trView').innerHTML = `<div class="mhead"><h1>${esc(x.client)}</h1><span class="vhead"><span class="chip st">${t('stat_' + x.status)}</span>${x.canEdit ? `<a class="btn ghost sm" href="#/report/edit/${esc(x.id)}">${t('edit')}</a>` : ''}</span></div><dl class="tv">
    ${dl('trPlant', x.plant)}${dl('trRef', x.ref)}${dl('trRev', x.rev)}${dl('trDate', x.date ? fmtDay(x.date) : '')}${dl('trEquip', eqLabel(x))}${dl('trBy', x.createdByName)}${dl('trObj', x.objective)}${dl('trHyp', x.hypotheses)}</dl>
    ${tbl('trInputs', x.inputs, IN_COLS)}${tbl('trWp', (x.wps || []).map((w, i) => ({ ...w, title: 'WP' + String(i + 1).padStart(2, '0') + ' — ' + w.title })), WP_COLS)}
    ${x.optional ? `<dl class="tv"><div class="trsec"><h3>${t('trOpt')}</h3><dd>${esc(x.optional)}</dd></div></dl>` : ''}
    ${(x.methods && x.methods.length) || x.methNotes ? `<div class="trsec"><h3>${t('trMeth')}</h3><dd class="tv">${esc((x.methods || []).join(' · '))}${x.methNotes ? '\n' + esc(x.methNotes) : ''}</dd></div>` : ''}
    ${tbl('trDisp', x.disp, DI_COLS)}${tbl('trItp', x.itp, IT_COLS)}
    ${x.photos && x.photos.length ? `<div class="trsec"><h3>${t('trPhotos')}</h3><div class="tgrid">${x.photos.map(p => `<a class="tph" href="${esc(p.url)}" target="_blank" rel="noopener"><img src="${esc(p.url)}" alt="" loading="lazy"><small style="display:block;padding:6px 8px">${esc(p.desc)}</small></a>`).join('')}</div></div>` : ''}
    ${x.outputUrl || x.canEdit ? `<div class="trsec"><h3>${t('outH')}</h3><div class="row2 outbtns">${x.outputUrl ? `<a class="btn ghost" href="${esc(x.outputUrl)}" target="_blank" rel="noopener">${lico('file')} ${t('outOpen')}</a><button class="btn ghost" id="trShare">${lico('share')} ${t('share')}</button>` : ''}
      ${x.canEdit ? `<button class="btn" id="trOut">${t(x.outputUrl ? 'outRecreate' : 'trOutCreate')}</button>` : ''}</div></div>` : ''}
    ${x.updatedAt ? `<p class="hint" style="margin-top:14px">${t('lastEdit')}: ${esc(x.updatedByName)} · ${fmtDate(x.updatedAt)}</p>` : ''}<div id="histBox"></div>`;
  if ($('#trOut')) $('#trOut').onclick = () => trOutputsPopup(x);
  if ($('#trShare')) $('#trShare').onclick = () => shareLink(x.client + ' — ' + eqLabel(x), x.outputUrl);
  histLoad('report', x.id);
}

/* ===== fin.js ===== */
// Phase 7: Financial — My Hub (reports received + my offers + report requests), commercial offer form & view, admin approval.
const isFin = () => S.user && S.user.role === 'financial';
const CUR = ['EGP', 'SAR', 'USD', 'EUR', 'AED'], BANK_KEYS = ['bk_name', 'bk_branch', 'bk_swift', 'bk_account', 'bk_iban'];
const OF = { reports: [], offers: [], reqs: [], tab: 'reports' };
const money = n => Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
const offSc = st => ({ pending: '#d9822b', approved: 'var(--g)', rejected: '#e5484d' }[st] || '#888');

// ---------- hub ----------
function finPage() {
  return `<div class="sales"><div class="mhead"><div><h1>${t('hub')}</h1><p class="sub" style="margin:2px 0 0">${t('ofSub')}</p></div>
    <button class="btn sm" id="rqNew">${lico('plus')} ${t('rqNew')}</button></div>
    <div class="tabs" id="ofTabs"><button data-t="reports">${t('ofReports')}</button><button data-t="offers">${t('ofMine')}</button><button data-t="reqs">${t('rqList')}</button></div>
    <div class="olist" id="ofList"><div class="empty card">${t('loading')}</div></div></div>`;
}
async function finBind() {
  $('#rqNew').onclick = reqPopup;
  document.querySelectorAll('#ofTabs button').forEach(b => b.onclick = () => { OF.tab = b.dataset.t; finPaint(); });
  const [a, b, c] = await Promise.all([api('trList'), api('offList'), api('reqList')]); if (!$('#ofList')) return;
  const bad = [a, b, c].find(r => !r.ok); if (bad) { if (bad.error === 'auth') return logout(); $('#ofList').innerHTML = `<div class="empty card">${esc(t(bad.error) || bad.error)}</div>`; return; }
  OF.reports = a.items; OF.offers = b.items; OF.reqs = c.items; finPaint();
}
function finPaint() {
  if (!$('#ofList')) return;
  document.querySelectorAll('#ofTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === OF.tab));
  const L = $('#ofList');
  if (OF.tab === 'reports') {
    const done = new Set(OF.offers.map(o => o.reportId).filter(Boolean));
    L.innerHTML = OF.reports.length ? OF.reports.map(r => `<div class="orow" style="--sc:var(--g)"><div class="otop"><b>${esc(r.client)}</b>${done.has(r.id) ? `<span class="chip st">${t('ofHas')}</span>` : ''}</div>
      <div class="osub">${esc(r.ref || '—')} · ${t('trRev')} ${esc(r.rev || '0')}${r.plant ? ' · ' + esc(r.plant) : ''}</div><div class="osvc">${esc(eqLabel(r))}</div>
      <div class="ometa"><span>${fmtDay(r.date)} · ${esc(r.createdByName)}</span><span class="oact"><a class="btn ghost sm" href="#/report/${esc(r.id)}">${t('open')}</a><a class="btn sm" href="#/offer/new/${esc(r.id)}">${t('ofCreate')}</a></span></div></div>`).join('')
      : `<div class="empty card">${t('ofNoReports')}<br><button class="btn sm" id="rqNew2" style="margin-top:12px">${t('rqNew')}</button></div>`;
    if ($('#rqNew2')) $('#rqNew2').onclick = reqPopup;
    L.insertAdjacentHTML('beforeend', `<a class="btn ghost" href="#/offer/new" style="text-decoration:none;text-align:center">${t('ofBlank')}</a>`);
  } else if (OF.tab === 'offers') {
    L.innerHTML = OF.offers.length ? OF.offers.map(o => `<div class="orow" data-id="${esc(o.id)}" style="--sc:${offSc(o.status)}"><div class="otop"><b>${esc(o.preparedFor)}</b><span class="chip st">${t('of_' + o.status)}</span></div>
      <div class="osub">${esc(o.ref || '—')} · ${t('trRev')} ${esc(o.rev || '00')}</div><div class="osvc">${esc(o.title)}</div>
      <div class="ometa"><span>${fmtDay(o.date)} · ${esc(o.createdByName)}</span><b>${money(o.total)} ${esc(o.currency)}</b></div></div>`).join('') : `<div class="empty card">${t('ofEmpty')}</div>`;
    L.querySelectorAll('.orow').forEach(el => el.onclick = () => (location.hash = '#/offer/' + el.dataset.id));
  } else {
    L.innerHTML = OF.reqs.length ? OF.reqs.map(r => `<div class="orow" style="--sc:${r.status === 'done' ? 'var(--g)' : '#d9822b'}" ${r.reportId ? `data-rep="${esc(r.reportId)}"` : ''}><div class="otop"><b>${esc(r.company)}</b><span class="chip st">${t('rq_' + r.status)}</span></div>
      ${r.plant ? `<div class="osub">${esc(r.plant)}</div>` : ''}<div class="osvc">${esc(r.work)}</div><div class="ometa"><span>${fmtDay(String(r.createdAt).slice(0, 10))} · ${esc(r.createdByName)}</span></div></div>`).join('') : `<div class="empty card">${t('rqEmpty')}</div>`;
    L.querySelectorAll('[data-rep]').forEach(el => el.onclick = () => (location.hash = '#/report/' + el.dataset.rep));
  }
}
function reqPopup() {
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('rqNew')}</h3>
    <label for="rqCo">${t('rqCompany')}</label><input id="rqCo" maxlength="120"><label for="rqPl">${t('trPlant')}</label><input id="rqPl" maxlength="120">
    <label for="rqWk">${t('rqWork')}</label><textarea id="rqWk" rows="3" maxlength="1000"></textarea><label for="rqNt">${t('rqNotes')}</label><textarea id="rqNt" rows="2" maxlength="1000"></textarea>
    <div class="err" id="rqEr"></div><div class="row2"><button class="btn ghost" id="rqC">${t('cancel')}</button><button class="btn" id="rqS">${t('send')}</button></div></div>`;
  openOverlay(closeAll); $('#rqC').onclick = closeAll;
  $('#rqS').onclick = async () => {
    const v = id => $('#' + id).value.trim(); if (!v('rqCo') || !v('rqWk')) return ($('#rqEr').textContent = t('req'));
    $('#rqS').disabled = true; loading(true); const r = await api('reqAdd', { company: v('rqCo'), plant: v('rqPl'), work: v('rqWk'), notes: v('rqNt') }); loading(false);
    if (!r.ok) { $('#rqS').disabled = false; return ($('#rqEr').textContent = t(r.error) || r.error); }
    closeAll(); modal(CHECK, t('rqSentT'), t('rqSentB')); if (isFin()) { OF.tab = 'reqs'; finBind(); }
  };
}

// ---------- offer page: #/offer/new[/<reportId>] form, #/offer/<id> view ----------
function offerPage() {
  const id = location.hash.split('/')[2];
  if (id === 'new' || id === 'edit') return (isFin() || S.user.role === 'admin') ? `<div class="card trf" id="ofForm"><div class="empty">${t('loading')}</div></div>` : `<div class="card"><p class="soon">${t('forbidden')}</p></div>`;
  return `<div class="card" id="ofView"><div class="empty">${t('loading')}</div></div>`;
}
function offerBind() { const p = location.hash.split('/'); if (p[2] === 'new') return $('#ofForm') && ofFormLoad(p[3]); if (p[2] === 'edit') return $('#ofForm') && ofFormLoad('', p[3]); ofViewLoad(p[2]); }

const oiRow = (v = {}) => `<div class="trow oi"><button type="button" class="trx" aria-label="x">×</button><textarea data-k="desc" rows="2" maxlength="400" placeholder="${esc(t('ofDesc'))}">${esc(v.desc || '')}</textarea>
  <input data-k="basis" maxlength="20" placeholder="${esc(t('ofBasis'))}" value="${esc(v.basis || 'LS')}"><input data-k="price" inputmode="decimal" maxlength="14" placeholder="${esc(t('ofPrice'))}" value="${v.price ? esc(v.price) : ''}"></div>`;
const kvRow = (v = {}) => `<div class="trow kv"><button type="button" class="trx" aria-label="x">×</button><input data-k="k" maxlength="60" placeholder="${esc(t('ofItem'))}" value="${esc(v.k || '')}"><input data-k="v" maxlength="120" placeholder="${esc(t('ofDetails'))}" value="${esc(v.v || '')}"></div>`;
function rowsBox(id, html, rowFn) { return `<div class="trows" id="${id}">${html}</div><button type="button" class="btn ghost sm tradd" data-for="${id}" data-fn="${rowFn}">+ ${t('trAddRow')}</button>`; }
const rowsGet = id => [...$('#' + id).children].map(r => Object.fromEntries([...r.querySelectorAll('[data-k]')].map(i => [i.dataset.k, i.value.trim()])));
const num = v => { const n = Number(String(v || '').replace(/[^\d.]/g, '')); return isFinite(n) ? n : 0; };

// reportId: new offer from a report; editId: edit an existing offer (all fields prefilled from it)
async function ofFormLoad(reportId, editId) {
  const [dr, rr] = await Promise.all([editId ? api('offGet', { id: editId }) : api('offDefaults'), reportId ? api('trGet', { id: reportId }) : Promise.resolve({ ok: true })]); if (!$('#ofForm')) return;
  if (!dr.ok || !rr.ok) { const e = !dr.ok ? dr : rr; if (e.error === 'auth') return logout(); $('#ofForm').innerHTML = `<div class="empty">${esc(t(e.error) || e.error)}</div>`; return; }
  const E = editId ? dr.item : null;
  if (E && !E.canEdit) { $('#ofForm').innerHTML = `<div class="empty">${t('forbidden')}</div>`; return; }
  const key = editId ? 'offer:edit:' + editId : 'offer:new:' + (reportId || ''), DR = (draftGet(key) || {}).data, P = DR || E;   // P = what fills the form: unsaved draft, else the offer being edited
  const D = DR ? { ...(dr.item || {}), ...DR } : dr.item || {}, R = rr.item || null, T = D.terms || {}, C = D.clauses || {}, G = D.signs || {}, B = D.banks || {};
  const A0 = P ? (P.itemsA.length ? P.itemsA : [{}]) : R && R.wps && R.wps.length ? R.wps.map(w => ({ desc: w.title + (w.desc ? ' — ' + w.desc : ''), basis: 'LS' })) : [{}];
  const ev = (k, def) => P ? (P[k] || '') : def;
  const bankRows = arr => (arr && arr.length ? arr : BANK_KEYS.map(k => ({ k: t(k) }))).map(kvRow).join('');
  const f = (id, l, val = '', extra = '') => `<label for="${id}">${t(l)}</label><input id="${id}" maxlength="160" autocomplete="off" value="${esc(val)}" ${extra}>`;
  const ta = (id, l, val = '', n = 2000) => `<label for="${id}">${t(l)}</label><textarea id="${id}" rows="3" maxlength="${n}">${esc(val)}</textarea>`;
  $('#ofForm').innerHTML = `<h1>${t(E ? 'ofEdit' : 'ofNew')}</h1>${E && E.status !== 'pending' && S.user.role !== 'admin' ? `<p class="hint warnline">${t('ofEditReapprove')}</p>` : ''}${R ? `<p class="sub">${t('ofFrom')}: <a href="#/report/${esc(R.id)}">${esc(R.client)} — ${esc(R.ref || '')}</a></p>` : ''}
    <div class="trsec"><h3>${t('ofParties')}</h3>${f('ofPf', 'ofPrepFor', ev('preparedFor', R ? R.client : ''))}${f('ofAt', 'ofAttn', ev('attention', ''))}${f('ofIc', 'ofInspCo', D.inspCo || 'Arabian SSS – Steam System Solutions (Inspection)')}${f('ofRc', 'ofRepCo', D.repairCo || '')}</div>
    <div class="trsec"><h3>${t('ofDetailsH')}</h3>${f('ofTi', 'ofTitle', ev('title', R ? eqLabel(R) : ''))}${f('ofSt', 'ofSubtitle', ev('subtitle', R && R.plant ? R.plant : ''))}
      <div class="row2"><div style="flex:1">${f('ofRf', 'trRef', ev('ref', ''))}</div><div style="width:90px">${f('ofRv', 'trRev', ev('rev', '00'))}</div></div>
      <label for="ofDt">${t('trDate')}</label><input id="ofDt" type="date" value="${esc(ev('date', new Date().toISOString().slice(0, 10)))}">${f('ofDs', 'ofDocSt', ev('docStatus', t('ofDocStDef')))}
      <div class="row2"><div style="flex:1"><label>${t('ofCur')}</label>${ddHTML('ofCu', CUR.map(c => ({ v: c, l: c })), D.currency || 'EGP')}</div><div style="flex:1"><label>${t('ofVat')}</label>${ddHTML('ofVa', [{ v: 'excl', l: t('vat_excl') }, { v: 'incl', l: t('vat_incl') }], D.vat || 'excl')}</div></div>
      ${f('ofBs', 'ofBasisH', ev('basis', R ? `Technical report ${R.ref || ''} / Rev. ${R.rev || '00'}` : ''))}${ta('ofSm', 'ofSummary', ev('summary', ''), 3000)}</div>
    <div class="trsec"><h3>A · ${t('ofItemsA')}</h3>${rowsBox('ofA', A0.map(oiRow).join(''), 'oi')}<div class="osumrow"><label for="ofSa">${t('ofSubManual')}</label><input id="ofSa" inputmode="decimal" maxlength="14" value="${P && !P.itemsA.some(i => i.price) && P.subA ? P.subA : ''}"></div></div>
    <div class="trsec"><h3>B · ${t('ofItemsB')}</h3>${rowsBox('ofB', (P && P.itemsB.length ? P.itemsB : [{}]).map(oiRow).join(''), 'oi')}<div class="osumrow"><label for="ofSb">${t('ofSubManual')}</label><input id="ofSb" inputmode="decimal" maxlength="14" value="${P && !P.itemsB.some(i => i.price) && P.subB ? P.subB : ''}"></div></div>
    <div class="ototal" id="ofTot"></div>
    <div class="trsec"><h3>${t('ofBankInsp')}</h3>${rowsBox('ofBi', bankRows(B.insp), 'kv')}</div>
    <div class="trsec"><h3>${t('ofBankRep')}</h3>${rowsBox('ofBr', bankRows(B.repair), 'kv')}</div>
    <div class="trsec"><h3>${t('ofTerms')}</h3>${f('ofTv', 'ofValidity', T.validity || '30 calendar days')}${ta('ofTp', 'ofPayment', T.payment || '', 400)}${f('ofTm', 'ofMobil', T.mobilization || '')}${f('ofTe', 'ofExec', T.execution || '')}</div>
    <div class="trsec"><h3>${t('ofClauses')}</h3>${ta('ofCs', 'ofScope', C.scope)}${ta('ofCa', 'ofAuth', C.authorization)}${ta('ofCp', 'ofProv', C.provisions)}${ta('ofCx', 'ofExcl', C.exclusions)}${ta('ofCd', 'ofDeliv', C.deliverables)}</div>
    <div class="trsec"><h3>${t('ofSigns')}</h3>${f('ofGi', 'ofSignInsp', G.insp || '')}${f('ofGr', 'ofSignRep', G.repair || '')}</div>
    <div class="err" id="ofEr"></div><button class="btn" id="ofSend">${t(E ? (S.user.role === 'admin' ? 'saveChanges' : 'ofResubmit') : 'ofSubmit')}</button>`;
  ddBind('ofCu', CUR.map(c => ({ v: c, l: c })), ofTotal); ddBind('ofVa', [{ v: 'excl', l: t('vat_excl') }, { v: 'incl', l: t('vat_incl') }], ofTotal);
  document.querySelectorAll('#ofForm .tradd').forEach(b => b.onclick = () => { const box = $('#' + b.dataset.for); if (box.children.length < 20) { box.insertAdjacentHTML('beforeend', b.dataset.fn === 'oi' ? oiRow() : kvRow()); ofTotal(); } });
  document.querySelectorAll('#ofForm .trows').forEach(box => box.onclick = e => { if (!e.target.classList.contains('trx')) return; const oi = !!e.target.closest('.oi'); e.target.closest('.trow').remove(); if (!box.children.length) box.insertAdjacentHTML('beforeend', oi ? oiRow() : kvRow()); ofTotal(); });
  $('#ofForm').addEventListener('input', e => {
    if (e.target.matches('[data-k="price"],#ofSa,#ofSb')) e.target.value = e.target.value.replace(/[^\d.,]/g, '');
    if (e.target.closest('#ofA,#ofB') || e.target.matches('#ofSa,#ofSb')) ofTotal();
  });
  ofTotal();
  const v = id => $('#' + id).value.trim();
  const items = id => rowsGet(id).filter(r => r.desc).map(r => ({ desc: r.desc, basis: r.basis || 'LS', price: num(r.price) }));
  const kvs = id => rowsGet(id).filter(r => r.k && r.v);
  const collect = () => ({ id: E ? E.id : '', reportId: R ? R.id : '', preparedFor: v('ofPf'), attention: v('ofAt'), inspCo: v('ofIc'), repairCo: v('ofRc'), title: v('ofTi'), subtitle: v('ofSt'),
    ref: v('ofRf'), rev: v('ofRv'), date: v('ofDt'), docStatus: v('ofDs'), currency: $('#ofCu').dataset.v, vat: $('#ofVa').dataset.v, basis: v('ofBs'), summary: v('ofSm'),
    itemsA: items('ofA'), itemsB: items('ofB'), subA: num(v('ofSa')), subB: num(v('ofSb')), banks: { insp: kvs('ofBi'), repair: kvs('ofBr') },
    terms: { validity: v('ofTv'), payment: v('ofTp'), mobilization: v('ofTm'), execution: v('ofTe') },
    clauses: { scope: v('ofCs'), authorization: v('ofCa'), provisions: v('ofCp'), exclusions: v('ofCx'), deliverables: v('ofCd') }, signs: { insp: v('ofGi'), repair: v('ofGr') } });
  const route = location.hash;
  if (DR) draftNote($('#ofForm'), key);
  draftWatch($('#ofForm'), key, d => ({ label: d.preparedFor || d.title || t('ofNew'), route }), collect);
  $('#ofSend').onclick = async () => {
    const er = $('#ofEr'), data = collect(), tot = ofTotal();
    if (!data.preparedFor || !data.title || !(data.itemsA.length || data.itemsB.length)) return (er.textContent = t('offNeed'));
    if (!tot) return (er.textContent = t('offPrice'));
    er.textContent = ''; $('#ofSend').disabled = true; loading(true);
    const r = await api(E ? 'offUpdate' : 'offAdd', data);
    loading(false);
    if (!r.ok) { $('#ofSend').disabled = false; return (er.textContent = t(r.error) || r.error); }
    draftDel(key);
    if (E) location.hash = '#/offer/' + r.id; else { modal(CHECK, t(r.status === 'approved' ? 'ofOkAdmT' : 'ofOkT'), t(r.status === 'approved' ? 'ofOkAdmB' : 'ofOkB')); OF.tab = 'offers'; location.hash = '#/offer/' + r.id; }
  };
}
// section subtotal = sum of item prices; if no item has a price, the manual lump-sum field is used
function ofTotal() {
  if (!$('#ofTot')) return 0;
  const sec = (id, man) => { const rows = rowsGet(id).filter(r => r.desc), priced = rows.some(r => num(r.price)); $('#' + man).closest('.osumrow').hidden = priced || !rows.length; return !rows.length ? 0 : priced ? rows.reduce((s, r) => s + num(r.price), 0) : num($('#' + man).value); };
  const a = sec('ofA', 'ofSa'), b = sec('ofB', 'ofSb'), c = $('#ofCu').dataset.v || 'EGP';
  $('#ofTot').innerHTML = `<div><span>${t('ofSubA')}</span><b>${money(a)} ${c}</b></div><div><span>${t('ofSubB')}</span><b>${money(b)} ${c}</b></div><div class="g"><span>${t('ofGrand')} (${t('vat_' + ($('#ofVa').dataset.v || 'excl'))})</span><b>${money(a + b)} ${c}</b></div>`;
  return a + b;
}
async function ofViewLoad(id) {
  const r = await api('offGet', { id }); if (!$('#ofView')) return;
  if (!r.ok) { if (r.error === 'auth') return logout(); $('#ofView').innerHTML = `<div class="empty">${esc(t(r.error) || r.error)}</div>`; return; }
  const o = r.item, c = esc(o.currency), dl = (l, v) => v ? `<dt>${t(l)}</dt><dd>${esc(v)}</dd>` : '';
  const tbl = (letter, co, items, sub) => items.length ? `<div class="trsec"><h3>${letter} · ${esc(co || t(letter === 'A' ? 'ofItemsA' : 'ofItemsB'))}</h3><div class="otbl"><table><thead><tr><th>${t('ofItem')}</th><th>${t('ofDesc')}</th><th>${t('ofBasis')}</th><th>${t('ofPrice')} (${c})</th></tr></thead><tbody>
    ${items.map((x, i) => `<tr><td>${letter}${i + 1}</td><td>${esc(x.desc)}</td><td>${esc(x.basis)}</td><td>${x.price ? money(x.price) : ''}</td></tr>`).join('')}
    <tr class="sub"><td></td><td>${t(letter === 'A' ? 'ofSubA' : 'ofSubB')}</td><td></td><td>${money(sub)}</td></tr></tbody></table></div></div>` : '';
  const bank = (title, rows) => rows && rows.length ? `<div class="trsec"><h3>${esc(title)}</h3><dl class="tv">${rows.map(x => `<dt>${esc(x.k)}</dt><dd>${esc(x.v)}</dd>`).join('')}</dl></div>` : '';
  const T = o.terms, C = o.clauses;
  $('#ofView').innerHTML = `<div class="mhead"><div><h1>${esc(o.title)}</h1>${o.subtitle ? `<p class="sub" style="margin:2px 0 0">${esc(o.subtitle)}</p>` : ''}</div><span class="vhead"><span class="chip st" style="--sc:${offSc(o.status)}">${t('of_' + o.status)}</span>${o.canEdit ? `<a class="btn ghost sm" href="#/offer/edit/${esc(o.id)}">${t('edit')}</a>` : ''}</span></div>
    <dl class="tv">${dl('ofPrepFor', o.preparedFor + (o.attention ? ' | ' + o.attention : ''))}${dl('ofInspCo', o.inspCo)}${dl('ofRepCoV', o.repairCo)}${dl('trRef', [o.ref, o.rev && 'Rev. ' + o.rev].filter(Boolean).join(' / '))}
      ${dl('trDate', o.date ? fmtDay(o.date) : '')}${dl('ofDocSt', o.docStatus)}${dl('ofBasisH', [o.basis, o.currency + ', ' + t('vat_' + o.vat)].filter(Boolean).join(' | '))}${dl('trBy', o.createdByName)}</dl>
    ${o.summary ? `<div class="trsec"><h3>${t('ofSummary')}</h3><p class="opara">${esc(o.summary)}</p></div>` : ''}
    ${tbl('A', o.inspCo, o.itemsA, o.subA)}${tbl('B', o.repairCo, o.itemsB, o.subB)}
    <div class="ototal"><div><span>${t('ofSubA')}</span><b>${money(o.subA)} ${c}</b></div><div><span>${t('ofSubB')}</span><b>${money(o.subB)} ${c}</b></div><div class="g"><span>${t('ofGrand')} (${t('vat_' + o.vat)})</span><b>${money(o.total)} ${c}</b></div></div>
    ${bank(t('ofBankInsp') + (o.inspCo ? ' — ' + o.inspCo : ''), o.banks.insp)}${bank(t('ofBankRep') + (o.repairCo ? ' — ' + o.repairCo : ''), o.banks.repair)}
    <div class="trsec"><h3>${t('ofTerms')}</h3><dl class="tv">${dl('ofValidity', T.validity)}${dl('ofPayment', T.payment)}${dl('ofMobil', T.mobilization)}${dl('ofExec', T.execution)}</dl></div>
    ${['scope', 'authorization', 'provisions', 'exclusions', 'deliverables'].some(k => C[k]) ? `<div class="trsec"><h3>${t('ofClauses')}</h3><dl class="tv">${dl('ofScope', C.scope)}${dl('ofAuth', C.authorization)}${dl('ofProv', C.provisions)}${dl('ofExcl', C.exclusions)}${dl('ofDeliv', C.deliverables)}</dl></div>` : ''}
    ${o.signs.insp || o.signs.repair ? `<div class="trsec"><h3>${t('ofSigns')}</h3><dl class="tv">${dl('ofSignInsp', o.signs.insp)}${dl('ofSignRep', o.signs.repair)}</dl></div>` : ''}
    ${o.outputUrl || o.canOutput ? `<div class="trsec"><h3>${t('outH')}</h3><div class="row2 outbtns">${o.outputUrl ? `<a class="btn ghost" href="${esc(o.outputUrl)}" target="_blank" rel="noopener">${lico('file')} ${t('outOpen')}</a><button class="btn ghost" id="ofShare">${lico('share')} ${t('share')}</button>` : ''}
      ${o.canOutput ? `<button class="btn" id="ofOut">${t(o.outputUrl ? 'outRecreate' : 'outCreate')}</button>` : ''}</div></div>` : ''}
    ${o.updatedAt ? `<p class="hint" style="margin-top:14px">${t('lastEdit')}: ${esc(o.updatedByName)} · ${fmtDate(o.updatedAt)}</p>` : ''}
    ${o.canDecide ? `<div class="row2" id="ofDec"><button class="btn no" data-d="0">${t('reject')}</button><button class="btn" data-d="1">${t('approve')}</button></div>` : ''}`;
  $('#ofView').insertAdjacentHTML('beforeend', '<div id="histBox"></div>'); histLoad('offer', o.id);
  if ($('#ofOut')) $('#ofOut').onclick = () => outputsPopup(o);
  if ($('#ofShare')) $('#ofShare').onclick = () => shareLink(o.preparedFor + ' — ' + o.title, o.outputUrl);
  if (o.canDecide) $('#ofDec').querySelectorAll('button').forEach(b => b.onclick = async () => {
    const row = $('#ofDec'); row.querySelectorAll('button').forEach(x => x.disabled = true); const done = busyRow(row);
    const res = await api('offDecide', { id: o.id, approve: b.dataset.d === '1' });
    if (!res.ok) { done(); return modal(WARN, t('offer'), t(res.error) || res.error); }
    loadNotifs(); ofViewLoad(o.id);
  });
}

// ---------- technical side: open requests from financial ----------
async function techReqs() {
  const r = await api('reqList'); const box = $('#trReqs'); if (!box || !r.ok || !r.items.length) return;
  box.innerHTML = `<h3 class="rqh">${t('rqOpen')}</h3>` + r.items.map(q => `<div class="orow" style="--sc:#d9822b"><div class="otop"><b>${esc(q.company)}</b><span class="chip st">${t('rq_open')}</span></div>
    ${q.plant ? `<div class="osub">${esc(q.plant)}</div>` : ''}<div class="osvc">${esc(q.work)}</div>${q.notes ? `<div class="osub">${esc(q.notes)}</div>` : ''}
    <div class="ometa"><span>${t('rqBy')} ${esc(q.createdByName)} · ${fmtDay(String(q.createdAt).slice(0, 10))}</span><a class="btn sm" href="#/report/new/${esc(q.id)}">${t('rqStart')}</a></div></div>`).join('');
}

/* ===== out.js ===== */
// Phase 8: Outputs — approved offer -> logos + roles -> PDF (pdfmake, self-hosted in vendor/, loaded on demand) -> Drive + Library > Reports, with Share.
const PDF_G = '#3f9d1f', PDF_TX = '#14201a', PDF_MUT = '#667268', PDF_BG = '#eef6ea', PDF_BD = '#cfdcc9';
let PDFMAKE = null;
function loadScript(src) { return new Promise((ok, bad) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); }); }
async function pdfLib() { if (!PDFMAKE) PDFMAKE = loadScript('vendor/pdfmake.min.js').then(() => loadScript('vendor/vfs_fonts.js')).then(() => window.pdfMake); return PDFMAKE; }
const blobToDataUrl = b => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); });
async function defaultLogo() { try { return await blobToDataUrl(await (await fetch('assets/logo-original.jpg')).blob()); } catch (e) { return ''; } }

// share a link: native share sheet on phones, otherwise copy to clipboard
async function shareLink(title, url) {
  if (navigator.share) { try { await navigator.share({ title, url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(url); modal(CHECK, t('linkCopied'), url); } catch (e) { modal(CHECK, t('share'), url); }
}

// popup: role + logo per company, optional cover photo, then build + upload
function outputsPopup(o) {
  const parts = [{ k: 'client', role: t('outRoleClient'), name: o.preparedFor }, { k: 'insp', role: t('outRoleInsp'), name: o.inspCo }].concat(o.repairCo ? [{ k: 'repair', role: t('outRoleRepair'), name: o.repairCo }] : []);
  const st = { logos: {}, photo: '', cap: '' };
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('outCreate')}</h3><p class="hint">${t('outHint')}</p>
    ${parts.map(p => `<div class="outp"><div class="outl" id="ol_${p.k}"><span>${t('outNoLogo')}</span></div><div class="outf"><b>${esc(p.name || '—')}</b>
      <input id="or_${p.k}" maxlength="40" value="${esc(p.role)}" aria-label="${t('outRole')}"><label class="btn ghost sm filebtn">${lico('clip')} ${t('outLogo')}<input type="file" accept="image/*" data-k="${p.k}" hidden></label></div></div>`).join('')}
    <label>${t('outPhoto')}</label><div class="outp"><div class="outl wide" id="ol_photo"><span>${t('outNoPhoto')}</span></div><div class="outf"><input id="oCap" maxlength="160" placeholder="${t('outCaption')}">
      <label class="btn ghost sm filebtn">${lico('clip')} ${t('outPickPhoto')}<input type="file" accept="image/*" data-k="photo" hidden></label></div></div>
    <div class="err" id="oEr"></div><div class="row2"><button class="btn ghost" id="oC">${t('cancel')}</button><button class="btn" id="oGo">${t('outGen')}</button></div></div>`;
  openOverlay(closeAll); $('#oC').onclick = closeAll;
  const paint = k => { const src = k === 'photo' ? st.photo : st.logos[k]; $('#ol_' + k).innerHTML = src ? `<img src="${src}" alt="">` : `<span>${t(k === 'photo' ? 'outNoPhoto' : 'outNoLogo')}</span>`; };
  defaultLogo().then(d => { if (d && !st.logos.insp) { st.logos.insp = d; if ($('#ol_insp')) paint('insp'); } });
  document.querySelectorAll('#modalHost input[type=file]').forEach(i => i.onchange = async () => {
    const f = i.files[0]; i.value = ''; if (!f) return; const b = await shrinkTo500(f); if (!b) return;
    const url = 'data:image/jpeg;base64,' + b; if (i.dataset.k === 'photo') st.photo = url; else st.logos[i.dataset.k] = url; paint(i.dataset.k);
  });
  $('#oGo').onclick = async () => {
    const roles = Object.fromEntries(parts.map(p => [p.k, $('#or_' + p.k).value.trim() || p.role]));
    $('#oGo').disabled = true; $('#oEr').textContent = ''; loading(true);
    try {
      const pm = await pdfLib();
      const dd = offerPdf(o, { roles, logos: st.logos, photo: st.photo, caption: $('#oCap').value.trim() });
      const b64 = await new Promise(ok => pm.createPdf(dd).getBase64(ok));
      const name = ('Commercial Offer ' + [o.ref, o.preparedFor, o.title].filter(Boolean).join(' - ')).replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 120) + '.pdf';
      const r = await api('offOutput', { id: o.id, data: b64, name });
      loading(false);
      if (!r.ok) { $('#oGo').disabled = false; return ($('#oEr').textContent = t(r.error) || r.error); }
      closeAll(); outputDone(o, r.url); ofViewLoad(o.id);
    } catch (e) { loading(false); $('#oGo').disabled = false; $('#oEr').textContent = t('outFail'); }
  };
}
function outputDone(o, url) {
  $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${CHECK}</div><h3>${t('outDoneT')}</h3><p style="color:var(--mut);margin:8px 0 0">${t('outDoneB')}</p>
    <div class="row2"><a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener" style="text-decoration:none;text-align:center">${t('open')}</a><button class="btn" id="oSh">${t('share')}</button></div></div>`;
  openOverlay(closeAll); $('#oSh').onclick = () => shareLink(o.preparedFor + ' — ' + o.title, url);
}

// ---------- the PDF (layout follows Nile_Sugar_Final_Commercial_Offer_Rev00.docx) ----------
function offerPdf(o, { roles, logos, photo, caption }) {
  const c = o.currency, vat = o.vat === 'incl' ? 'including VAT' : 'excluding VAT', ref = [o.ref, o.rev && 'Rev. ' + o.rev].filter(Boolean).join(' / ');
  const m = n => Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const hdr = txt => ({ text: txt, bold: true, color: '#fff', fillColor: PDF_G, fontSize: 8.5, margin: [4, 3, 4, 3] });
  const cell = (txt, x = {}) => Object.assign({ text: txt == null ? '' : String(txt), fontSize: 9, margin: [4, 4, 4, 4], color: PDF_TX }, x);
  const grid = { hLineWidth: () => .6, vLineWidth: () => .6, hLineColor: () => PDF_BD, vLineColor: () => PDF_BD };
  const kicker = n => ({ text: 'COMMERCIAL OFFER / ' + n, color: PDF_G, bold: true, fontSize: 9, characterSpacing: 1.5, margin: [0, 0, 0, 4] });
  const h2 = txt => ({ text: txt, fontSize: 17, bold: true, color: PDF_TX, margin: [0, 0, 0, 8] });
  const h3 = txt => ({ text: txt, fontSize: 11, bold: true, color: PDF_G, margin: [0, 12, 0, 6] });
  const logoCell = k => logos[k] ? { image: logos[k], fit: [150, 58], alignment: 'center', margin: [0, 6, 0, 6] } : { text: ({ client: o.preparedFor, insp: o.inspCo, repair: o.repairCo })[k] || '', alignment: 'center', bold: true, fontSize: 10, margin: [0, 24, 0, 24], color: PDF_TX };
  const keys = ['client', 'insp'].concat(o.repairCo ? ['repair'] : []);
  const band = { table: { widths: keys.map(() => '*'), body: [keys.map(k => ({ text: (roles[k] || '').toUpperCase(), bold: true, fontSize: 8, color: PDF_G, alignment: 'center', characterSpacing: 1, margin: [0, 6, 0, 2] })), keys.map(logoCell)] },
    layout: { hLineWidth: i => (i === 0 ? 2 : i === 2 ? .6 : 0), vLineWidth: () => 0, hLineColor: i => (i === 0 ? PDF_G : PDF_BD) }, margin: [0, 0, 0, 22] };
  const submitted = [o.inspCo && o.inspCo + (roles.insp ? ' (' + roles.insp + ')' : ''), o.repairCo && o.repairCo + (roles.repair ? ' (' + roles.repair + ')' : '')].filter(Boolean).join('\n');
  const details = { table: { widths: [130, '*'], body: [[hdr('OFFER DETAILS'), hdr('SUBMISSION INFORMATION')],
    [cell('Prepared for', { bold: true }), cell(o.preparedFor + (o.attention ? ' | ' + o.attention : ''))],
    [cell('Submitted by', { bold: true }), cell(submitted)],
    [cell('Reference / revision', { bold: true }), cell(ref || '—')],
    [cell('Date / status', { bold: true }), cell([o.date && fmtDayEn(o.date), o.docStatus].filter(Boolean).join(' / '))],
    [cell('Commercial basis', { bold: true }), cell([o.basis, c + ', ' + vat].filter(Boolean).join(' | '))]] }, layout: grid, margin: [0, 14, 0, 14] };
  const summary = o.summary ? { table: { widths: ['*'], body: [[{ stack: [{ text: 'EXECUTIVE SUMMARY', bold: true, color: PDF_G, fontSize: 8.5, characterSpacing: 1.2, margin: [0, 0, 0, 5] }, { text: o.summary, fontSize: 9.5, lineHeight: 1.3, color: PDF_TX }], fillColor: PDF_BG, margin: [10, 9, 10, 9] }]] },
    layout: { hLineWidth: () => 0, vLineWidth: i => (i === 0 ? 3 : 0), vLineColor: () => PDF_G } } : null;
  const items = (L, arr, sub, co, kind) => arr.length ? [h3(L + ' | ' + (co || '') + ' — ' + kind), { table: { headerRows: 1, widths: [34, '*', 40, 80], body: [[hdr('Item'), hdr('Description of services'), hdr('Basis'), Object.assign(hdr('Price (' + c + ')'), { alignment: 'right' })]]
    .concat(arr.map((x, i) => [cell(L + (i + 1)), cell(x.desc), cell(x.basis || 'LS'), cell(x.price ? m(x.price) : '', { alignment: 'right' })]))
    .concat([[cell(''), cell('Subtotal ' + L + ' — ' + kind, { bold: true }), cell(''), cell(m(sub), { bold: true, alignment: 'right' })].map(x => Object.assign(x, { fillColor: PDF_BG }))]) }, layout: grid }] : [];
  const bank = (title, rows) => rows && rows.length ? [h3(title), { table: { widths: [34, 140, '*'], body: [[hdr('Item'), hdr('Description'), hdr('Details')]].concat(rows.map((r, i) => [cell(i + 1), cell(r.k), cell(r.v)])) }, layout: grid }] : [];
  const T = o.terms || {}, C = o.clauses || {}, G = o.signs || {};
  const terms = [['Currency / tax', c + '. All quoted prices ' + (o.vat === 'incl' ? 'include' : 'exclude') + ' VAT.'], ['Offer validity', T.validity], ['Payment terms', T.payment], ['Mobilization lead time', T.mobilization], ['Estimated execution period', T.execution]].filter(r => r[1]);
  const clauses = [['Included basis', C.scope], ['Repair authorization', C.authorization], ['Client provisions', C.provisions], ['Exclusions / variations', C.exclusions], ['Deliverables', C.deliverables]].filter(r => r[1]);
  const sigCol = (role, co, who) => ({ stack: [{ text: ((co || '') + (role ? ' | ' + role : '')).toUpperCase(), bold: true, color: PDF_G, fontSize: 8.5 }, { text: 'Name / title: ' + (who || '_____________________'), fontSize: 9, margin: [0, 10, 0, 0] }, { text: 'Signature / stamp:', fontSize: 9, margin: [0, 10, 0, 40] }], margin: [6, 6, 6, 6] });
  return {
    pageSize: 'A4', pageMargins: [40, 40, 40, 50], info: { title: 'Commercial Offer ' + (o.ref || ''), author: o.inspCo || 'ArabianSSS' },
    defaultStyle: { fontSize: 10, color: PDF_TX },
    footer: (cur, cnt) => ({ margin: [40, 18, 40, 0], columns: [{ text: [o.inspCo, ref].filter(Boolean).join('  ·  '), fontSize: 7.5, color: PDF_MUT }, { text: cur + ' / ' + cnt, alignment: 'right', fontSize: 7.5, color: PDF_MUT }] }),
    content: [
      band, kicker('01'),
      { text: o.title, fontSize: 24, bold: true, color: PDF_TX },
      o.subtitle ? { text: o.subtitle, fontSize: 13, color: PDF_G, margin: [0, 4, 0, 0] } : '',
      photo ? { image: photo, fit: [515, 230], alignment: 'center', margin: [0, 16, 0, 4] } : '',
      photo && caption ? { text: caption, italics: true, fontSize: 8, color: PDF_MUT, alignment: 'center' } : '',
      details, summary || '',
      Object.assign(kicker('02'), { pageBreak: 'before' }), h2('Commercial pricing schedule'),
      { text: 'The following lump-sum items are offered' + (o.itemsB.length && o.itemsA.length ? ' separately for inspection and repair' : '') + (o.basis ? ', in accordance with ' + o.basis : '') + '. All amounts are in ' + c + ', ' + vat + '.', fontSize: 9.5, color: PDF_MUT },
      ...items('A', o.itemsA, o.subA, o.inspCo, 'Inspection'), ...items('B', o.itemsB, o.subB, o.repairCo, 'Repair'),
      h3('Total offer value | ' + vat.replace(/^./, s => s.toUpperCase())),
      { table: { widths: ['*', 110], body: [[hdr('COMMERCIAL SUMMARY'), Object.assign(hdr('AMOUNT (' + c + ')'), { alignment: 'right' })]]
        .concat(o.itemsA.length ? [[cell('Subtotal A — Inspection'), cell(m(o.subA), { alignment: 'right' })]] : []).concat(o.itemsB.length ? [[cell('Subtotal B — Repair'), cell(m(o.subB), { alignment: 'right' })]] : [])
        .concat([[cell('Grand total' + (o.itemsA.length && o.itemsB.length ? ' (A + B)' : '') + ', ' + vat, { bold: true, fillColor: PDF_BG }), cell(m(o.total), { bold: true, alignment: 'right', fillColor: PDF_BG, color: PDF_G })]]) }, layout: grid },
      { text: 'LS = lump sum per listed item. ' + (o.vat === 'incl' ? 'VAT is included.' : 'VAT is excluded and shall be added where applicable.'), fontSize: 8, color: PDF_MUT, margin: [0, 6, 0, 0] },
      ...bank((o.inspCo || 'Inspection company') + ' — Bank transfer details', o.banks.insp), ...bank((o.repairCo || 'Repair organization') + ' — Bank transfer details', o.banks.repair),
      Object.assign(kicker('03'), { pageBreak: 'before' }), h2('Commercial terms & conditions'),
      terms.length ? [h3('Commercial particulars'), { table: { widths: [140, '*'], body: [[hdr('Term'), hdr('Agreed commercial details')]].concat(terms.map(r => [cell(r[0], { bold: true }), cell(r[1])])) }, layout: grid }] : '',
      clauses.length ? [h3('Scope basis & commercial conditions'), ...clauses.map(r => ({ text: [{ text: r[0] + ' — ', bold: true }, r[1]], fontSize: 9.5, lineHeight: 1.3, margin: [0, 0, 0, 7] }))] : '',
      h3('Authorized submission'),
      { table: { widths: o.repairCo ? ['*', '*'] : ['*'], body: [[sigCol(roles.insp, o.inspCo, G.insp)].concat(o.repairCo ? [sigCol(roles.repair, o.repairCo, G.repair)] : [])] }, layout: grid },
      o.basis ? { text: 'This commercial offer shall be read together with ' + o.basis + '.', fontSize: 8, italics: true, color: PDF_MUT, margin: [0, 12, 0, 0] } : ''
    ]
  };
}
const fmtDayEn = s => new Date(s + 'T12:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });


/* ===== trout.js ===== */
// Technical report -> PDF (same pdfmake setup and look as the commercial offer) -> Drive + Library > Technical, with Share.
const INSP_CO = 'Arabian SSS – Steam System Solutions';
function trOutputsPopup(x) {
  const parts = [{ k: 'client', role: t('trRoleClient'), name: x.client }, { k: 'insp', role: t('outRoleInsp'), name: INSP_CO }];
  const st = { logos: {} }, nPh = (x.photos || []).length;
  $('#modalHost').innerHTML = `<div class="pop wide"><h3>${t('trOutCreate')}</h3><p class="hint">${t('trOutHint')}</p>
    ${parts.map(p => `<div class="outp"><div class="outl" id="ol_${p.k}"><span>${t('outNoLogo')}</span></div><div class="outf"><b>${esc(p.name || '—')}</b>
      <input id="or_${p.k}" maxlength="40" value="${esc(p.role)}" aria-label="${t('outRole')}"><label class="btn ghost sm filebtn">${lico('clip')} ${t('outLogo')}<input type="file" accept="image/*" data-k="${p.k}" hidden></label></div></div>`).join('')}
    <label for="trRb">${t('trReviewedBy')}</label><input id="trRb" maxlength="80">
    <label for="trAb">${t('trApprovedBy')}</label><input id="trAb" maxlength="80">
    ${nPh ? `<label class="chkrow"><input type="checkbox" id="trInPh" checked> ${t('trIncPhotos')} (${nPh})</label><label class="chkrow"><input type="checkbox" id="trCov" checked> ${t('trCoverPhoto')}</label>` : ''}
    <div class="err" id="oEr"></div><div class="row2"><button class="btn ghost" id="oC">${t('cancel')}</button><button class="btn" id="oGo">${t('outGen')}</button></div></div>`;
  openOverlay(closeAll); $('#oC').onclick = closeAll;
  const paint = k => { $('#ol_' + k).innerHTML = st.logos[k] ? `<img src="${st.logos[k]}" alt="">` : `<span>${t('outNoLogo')}</span>`; };
  defaultLogo().then(d => { if (d && !st.logos.insp) { st.logos.insp = d; if ($('#ol_insp')) paint('insp'); } });
  document.querySelectorAll('#modalHost input[type=file]').forEach(i => i.onchange = async () => {
    const f = i.files[0]; i.value = ''; if (!f) return; const b = await shrinkTo500(f); if (!b) return; st.logos[i.dataset.k] = 'data:image/jpeg;base64,' + b; paint(i.dataset.k);
  });
  $('#oGo').onclick = async () => {
    const roles = Object.fromEntries(parts.map(p => [p.k, $('#or_' + p.k).value.trim() || p.role]));
    const withPh = nPh && $('#trInPh').checked, cover = nPh && $('#trCov').checked;
    $('#oGo').disabled = true; $('#oEr').textContent = ''; loading(true);
    try {
      const [pm, ph] = await Promise.all([pdfLib(), withPh || cover ? api('trPhotos', { id: x.id }) : Promise.resolve({ ok: true, items: [] })]);
      if (!ph.ok) throw new Error(ph.error);
      const photos = ph.items.map(p => ({ img: 'data:' + p.mime + ';base64,' + p.data, desc: p.desc }));
      const dd = techPdf(x, { roles, logos: st.logos, photos: withPh ? photos : [], cover: cover ? photos[0] : null, reviewed: $('#trRb').value.trim(), approved: $('#trAb').value.trim() });
      const b64 = await new Promise(ok => pm.createPdf(dd).getBase64(ok));
      const name = ('Technical Report ' + [x.ref, x.client, eqLabelEn(x)].filter(Boolean).join(' - ')).replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 120) + '.pdf';
      const r = await api('trOutput', { id: x.id, data: b64, name });
      loading(false);
      if (!r.ok) { $('#oGo').disabled = false; return ($('#oEr').textContent = t(r.error) || r.error); }
      closeAll(); trOutputDone(x, r.url); trViewLoad(x.id);
    } catch (e) { loading(false); $('#oGo').disabled = false; $('#oEr').textContent = t('outFail'); }
  };
}
function trOutputDone(x, url) {
  $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${CHECK}</div><h3>${t('outDoneT')}</h3><p style="color:var(--mut);margin:8px 0 0">${t('trOutDoneB')}</p>
    <div class="row2"><a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener" style="text-decoration:none;text-align:center">${t('open')}</a><button class="btn" id="oSh">${t('share')}</button></div></div>`;
  openOverlay(closeAll); $('#oSh').onclick = () => shareLink(x.client + ' — ' + eqLabelEn(x), url);
}
const EQ_EN = { piping: 'Piping', vessels: 'Pressure vessels', hx: 'Heat exchangers', psv: 'PSVs', other: 'Other' };
const eqLabelEn = r => r.equipType === 'other' && r.equipOther ? r.equipOther : EQ_EN[r.equipType] || '';
const ST_EN = { draft: 'Draft', review: 'For review', issued: 'Issued' };
// ---------- the PDF ----------
function techPdf(x, { roles, logos, photos, cover, reviewed, approved }) {
  const ref = [x.ref, x.rev && 'Rev. ' + x.rev].filter(Boolean).join(' / ');
  const hdr = txt => ({ text: txt, bold: true, color: '#fff', fillColor: PDF_G, fontSize: 8.5, margin: [4, 3, 4, 3] });
  const cell = (txt, o = {}) => Object.assign({ text: txt == null ? '' : String(txt), fontSize: 9, margin: [4, 4, 4, 4], color: PDF_TX }, o);
  const grid = { hLineWidth: () => .6, vLineWidth: () => .6, hLineColor: () => PDF_BD, vLineColor: () => PDF_BD };
  let sec = 0; const kicker = (brk) => Object.assign({ text: 'TECHNICAL REPORT / ' + String(++sec).padStart(2, '0'), color: PDF_G, bold: true, fontSize: 9, characterSpacing: 1.5, margin: [0, 0, 0, 4] }, brk === 'gap' ? { margin: [0, 22, 0, 4] } : brk ? { pageBreak: 'before' } : {});
  const h2 = txt => ({ text: txt, fontSize: 17, bold: true, color: PDF_TX, margin: [0, 0, 0, 8] });
  const h3 = txt => ({ text: txt, fontSize: 11, bold: true, color: PDF_G, margin: [0, 12, 0, 6] });
  const para = txt => ({ text: txt, fontSize: 9.5, lineHeight: 1.3, color: PDF_TX });
  const box = (title, txt) => ({ table: { widths: ['*'], body: [[{ stack: [{ text: title, bold: true, color: PDF_G, fontSize: 8.5, characterSpacing: 1.2, margin: [0, 0, 0, 5] }, para(txt)], fillColor: PDF_BG, margin: [10, 9, 10, 9] }]] },
    layout: { hLineWidth: () => 0, vLineWidth: i => (i === 0 ? 3 : 0), vLineColor: () => PDF_G }, margin: [0, 0, 0, 6] });
  const table = (cols, rows, widths) => ({ table: { headerRows: 1, widths, body: [cols.map(hdr)].concat(rows.map(r => r.map(v => cell(v)))) }, layout: grid });
  const logoCell = k => logos[k] ? { image: logos[k], fit: [150, 58], alignment: 'center', margin: [0, 6, 0, 6] } : { text: k === 'client' ? x.client : INSP_CO, alignment: 'center', bold: true, fontSize: 10, margin: [0, 24, 0, 24], color: PDF_TX };
  const band = { table: { widths: ['*', '*'], body: [['client', 'insp'].map(k => ({ text: (roles[k] || '').toUpperCase(), bold: true, fontSize: 8, color: PDF_G, alignment: 'center', characterSpacing: 1, margin: [0, 6, 0, 2] })), ['client', 'insp'].map(logoCell)] },
    layout: { hLineWidth: i => (i === 0 ? 2 : i === 2 ? .6 : 0), vLineWidth: () => 0, hLineColor: i => (i === 0 ? PDF_G : PDF_BD) }, margin: [0, 0, 0, 22] };
  const details = { table: { widths: [130, '*'], body: [[hdr('REPORT DETAILS'), hdr('')],
    [cell('Client', { bold: true }), cell(x.client)], [cell('Plant / site', { bold: true }), cell(x.plant || '—')], [cell('Reference / revision', { bold: true }), cell(ref || '—')],
    [cell('Date / status', { bold: true }), cell([x.date && fmtDayEn(x.date), ST_EN[x.status]].filter(Boolean).join(' / '))], [cell('Equipment', { bold: true }), cell(eqLabelEn(x))],
    [cell('Inspection company', { bold: true }), cell(INSP_CO)], [cell('Prepared by', { bold: true }), cell(x.createdByName)]] }, layout: grid, margin: [0, 14, 0, 14] };
  const IN = (x.inputs || []), WP = (x.wps || []), DI = (x.disp || []), IT = (x.itp || []), M = x.methods || [];
  const ITP_EN = { hold: 'Hold (H)', witness: 'Witness (W)', review: 'Review (R)' };
  const s2 = IN.length || x.hypotheses, s3 = WP.length || x.optional || M.length || x.methNotes, s4 = DI.length || IT.length;
  const sig = (role, who) => ({ stack: [{ text: role.toUpperCase(), bold: true, color: PDF_G, fontSize: 8.5 }, { text: 'Name: ' + (who || '_____________________'), fontSize: 9, margin: [0, 10, 0, 0] }, { text: 'Signature / date:', fontSize: 9, margin: [0, 10, 0, 36] }], margin: [6, 6, 6, 6] });
  const phRows = []; for (let i = 0; i < photos.length; i += 2) phRows.push([0, 1].map(j => photos[i + j] ? { stack: [{ image: photos[i + j].img, fit: [245, 190], alignment: 'center' }, { text: 'Photo ' + (i + j + 1) + (photos[i + j].desc ? ' — ' + photos[i + j].desc : ''), fontSize: 8, italics: true, color: PDF_MUT, alignment: 'center', margin: [0, 4, 0, 0] }], margin: [4, 6, 4, 6] } : ''));
  return {
    pageSize: 'A4', pageMargins: [40, 40, 40, 50], info: { title: 'Technical Report ' + (x.ref || ''), author: INSP_CO }, defaultStyle: { fontSize: 10, color: PDF_TX },
    footer: (cur, cnt) => ({ margin: [40, 18, 40, 0], columns: [{ text: [INSP_CO, ref].filter(Boolean).join('  ·  '), fontSize: 7.5, color: PDF_MUT }, { text: cur + ' / ' + cnt, alignment: 'right', fontSize: 7.5, color: PDF_MUT }] }),
    content: [
      band, kicker(),
      { text: eqLabelEn(x) + ' — Technical Report', fontSize: 24, bold: true, color: PDF_TX },
      { text: [x.client, x.plant].filter(Boolean).join(' · '), fontSize: 13, color: PDF_G, margin: [0, 4, 0, 0] },
      cover ? { image: cover.img, fit: [515, 230], alignment: 'center', margin: [0, 16, 0, 4] } : '',
      cover && cover.desc ? { text: cover.desc, italics: true, fontSize: 8, color: PDF_MUT, alignment: 'center' } : '',
      details, x.objective ? box('SERVICE OBJECTIVE', x.objective) : '',
      s2 ? [kicker(true), h2('Reported inputs & damage assessment'),
        IN.length ? [h3('Reported inputs'), table(['#', 'Component', 'Material', 'Diameter / thickness', 'Visible indication', 'Service history'], IN.map((r, i) => [i + 1, r.component, r.material, r.dim, r.indication, r.history]), [16, '*', '*', '*', '*', '*'])] : '',
        x.hypotheses ? [h3('Damage hypotheses'), para(x.hypotheses)] : ''] : '',
      s3 ? [kicker(s2 ? 'gap' : true), h2('Scope of work & methodology'),
        WP.length ? [h3('Scope work packages'), table(['WP', 'Work package', 'Description'], WP.map((w, i) => ['WP' + String(i + 1).padStart(2, '0'), w.title, w.desc]), [36, 150, '*'])] : '',
        x.optional ? [h3('Optional services'), para(x.optional)] : '',
        M.length || x.methNotes ? [h3('Inspection methodology'), M.length ? { text: [{ text: 'Methods: ', bold: true }, M.join(' · ')], fontSize: 9.5, margin: [0, 0, 0, 6] } : '', x.methNotes ? para(x.methNotes) : ''] : ''] : '',
      s4 ? [kicker(s2 || s3 ? 'gap' : true), h2('Disposition & inspection test plan'),
        DI.length ? [h3('Disposition'), table(['#', 'Finding / condition', 'Disposition / action'], DI.map((d, i) => [i + 1, d.finding, d.action]), [16, '*', '*'])] : '',
        IT.length ? [h3('Inspection test plan (ITP)'), table(['#', 'Inspection point', 'Type'], IT.map((r, i) => [i + 1, r.point, ITP_EN[r.type] || r.type]), [16, '*', 90]),
          { text: 'H = hold point (work stops until released) · W = witness point · R = document review.', fontSize: 8, color: PDF_MUT, margin: [0, 6, 0, 0] }] : ''] : '',
      photos.length ? [kicker(true), h2('Photo record'), { table: { widths: ['*', '*'], body: phRows }, layout: { hLineWidth: () => 0, vLineWidth: () => 0 } }] : '',
      { stack: [h3('Report authorization'), { table: { widths: ['*', '*', '*'], body: [[sig('Prepared by', x.createdByName), sig('Reviewed by', reviewed), sig('Approved by', approved)]] }, layout: grid }], unbreakable: true, margin: [0, 10, 0, 0] }
    ]
  };
}

/* ===== visits.js ===== */
// Upcoming visits timeline (everyone), day-before reminders with Call / WhatsApp (sales), calendar subscription (Google / Apple).
const VIS = { items: [], today: '' };
const waNum = p => { const d = String(p || '').replace(/\D/g, ''); return /^0\d{10}$/.test(d) ? '2' + d : /^1\d{9}$/.test(d) ? '20' + d : d; };
const telNum = p => { const d = String(p || '').replace(/\D/g, ''); return /^1\d{9}$/.test(d) ? '0' + d : d; };
const fmtTime = s => { if (!s) return ''; const [h, m] = s.split(':').map(Number); return new Date(2000, 0, 1, h, m).toLocaleTimeString(lang === 'ar' ? 'ar-EG' : 'en-GB', { hour: 'numeric', minute: '2-digit' }); };
const dayDiff = s => Math.round((new Date(s + 'T12:00:00') - new Date(new Date().toLocaleDateString('en-CA') + 'T12:00:00')) / 864e5);
const whenLbl = s => { const n = dayDiff(s); return n === 0 ? t('vToday') : n === 1 ? t('vTomorrow') : n > 1 ? t('vInDays').replace('{n}', n) : fmtDay(s); };
function waText(c) {
  const what = c.kind === 'visit' ? t('vWaVisit') : c.what, when = fmtDay(c.date) + (c.time ? (lang === 'ar' ? ' الساعة ' : ' at ') + fmtTime(c.time) : '');
  return t('vWaMsg').replace('{p}', c.person || '').replace('{me}', S.user.name).replace('{w}', what).replace('{c}', c.company).replace('{d}', when).replace(/\s+,/g, ',').replace(/ {2,}/g, ' ');
}
// Call / WhatsApp buttons (a web app cannot dial by itself: tel: opens the dialer with the number ready)
function contactBtns(c) {
  if (!c.phone) return '';
  return `<a class="btn sm cbtn call" href="tel:${esc(telNum(c.phone))}">${VIC.call} ${t('vCall')}</a><a class="btn sm cbtn wa" href="https://wa.me/${esc(waNum(c.phone))}?text=${encodeURIComponent(waText(c))}" target="_blank" rel="noopener">${VIC.wa} WhatsApp</a>`;
}
const VIC = {
  call: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-3.9A8 8 0 1112 20a8 8 0 01-3.9-1z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 01-1.8-1.8l.8-1-1-2z"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.6-6-11a6 6 0 0112 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>'
};
async function visitsCount() {
  const r = await api('visits'); if (!r.ok) return; VIS.items = r.items; VIS.today = r.today;
  const b = $('#vbadge'); if (b) { b.hidden = !r.items.length; b.textContent = r.items.length; }
}
async function openVisits() {
  closeAll();
  $('#modalHost').innerHTML = `<div class="pop wide vpop"><div class="mhead"><h3>${t('vTitle')}</h3><button class="btn ghost sm" id="vX">${t('close')}</button></div><div id="vList"><div class="ldots" role="status"><i></i><i></i><i></i><i></i></div></div></div>`;
  openOverlay(closeAll); $('#vX').onclick = closeAll;
  await visitsCount(); if (!$('#vList')) return;
  const L = VIS.items;
  $('#vList').innerHTML = L.length ? `<div class="tl">${L.map((v, i) => `<button class="tli ${i === 0 ? 'next' : ''}" data-i="${i}"><span class="tld"><b>${new Date(v.visitDate + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric' })}</b><small>${new Date(v.visitDate + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { month: 'short' })}</small></span>
    <span class="tlc">${i === 0 ? `<em class="tln">${t('vNext')}</em>` : ''}<b>${esc(v.company)}</b><small>${whenLbl(v.visitDate)}${v.visitTime ? ' · ' + fmtTime(v.visitTime) : ''}${v.location ? ' · ' + esc(v.location) : ''}</small>${v.service || v.activity ? `<small>${esc(v.service || v.activity)}</small>` : ''}</span><span class="tla">›</span></button>`).join('')}</div>`
    : `<div class="empty">${VIC.cal}<p>${t('vNone')}</p></div>`;
  $('#vList').querySelectorAll('.tli').forEach(b => b.onclick = () => visitDetails(L[b.dataset.i]));
}
function gcalLink(v) {   // one-off "add to Google Calendar" for this visit
  const d = v.visitDate.replace(/-/g, ''), st = v.visitTime ? v.visitTime.replace(':', '') + '00' : '', end = v.visitTime ? String(Math.min(23, +v.visitTime.slice(0, 2) + 2)).padStart(2, '0') + v.visitTime.slice(3) + '00' : '';
  const nx = new Date(new Date(v.visitDate + 'T12:00:00').getTime() + 864e5).toISOString().slice(0, 10).replace(/-/g, '');
  const det = [['Company', v.company], ['Activity', v.activity], ['Key person', v.keyPerson], ['Phone', v.phone], ['Service', v.service], ['Needs / problem', v.needs]].filter(r => r[1]).map(r => r[0] + ': ' + r[1]).join('\n') + '\n\n— ArabianSSS platform';
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Site visit — ' + v.company) + '&dates=' + (st ? d + 'T' + st + '/' + d + 'T' + end + '&ctz=Africa/Cairo' : d + '/' + nx) + '&details=' + encodeURIComponent(det) + (v.location ? '&location=' + encodeURIComponent(v.location) : '');
}
function visitDetails(v) {
  const row = (l, x) => x ? `<dt>${t(l)}</dt><dd>${esc(x)}</dd>` : '';
  $('#modalHost').innerHTML = `<div class="pop wide vpop"><div class="mhead"><button class="btn ghost sm" id="vB">‹ ${t('vTitle')}</button></div>
    <div class="vhero"><span class="vdate">${VIC.cal}<b>${whenLbl(v.visitDate)}</b><small>${fmtDay(v.visitDate)}${v.visitTime ? ' · ' + fmtTime(v.visitTime) : ''}</small></span><h3>${esc(v.company)}</h3>${v.location ? `<small>${VIC.pin} ${esc(v.location)}</small>` : ''}</div>
    <dl class="tv">${row('oActivity', v.activity)}${row('oKey', v.keyPerson)}${row('phone', showPhone(v.phone))}${row('oEmail', v.email)}${row('oService', v.service)}${row('oNeeds', v.needs)}${row('oNotes', v.notes)}${row('oStage', t('st_' + v.stage))}${row('vOwner', v.ownerName)}</dl>${mapCardHTML(v, v.location)}
    <div class="vacts">${v.mapUrl ? `<a class="btn sm" href="${esc(mapDir(v))}" target="_blank" rel="noopener">${GPIN} ${t('mpDir')}</a>` : ''}${contactBtns({ kind: 'visit', date: v.visitDate, time: v.visitTime, person: v.keyPerson, phone: v.phone, company: v.company })}
      ${v.reportId ? `<a class="btn sm ghost" href="#/report/${esc(v.reportId)}">${lico('file')} ${t('vReport')}</a>` : ''}<a class="btn sm ghost" href="${gcalLink(v)}" target="_blank" rel="noopener"><img class="calic sm" src="assets/cal-google.png" alt=""> ${t('vAddCal')}</a></div></div>`;
  openOverlay(closeAll); $('#vB').onclick = openVisits;
  $('#modalHost').querySelectorAll('a[href^="#/"]').forEach(a => a.addEventListener('click', () => setTimeout(closeAll, 0)));
}
// ---------- calendar subscription ----------
async function calUrls() {
  const r = await api('calLink'); if (!r.ok) return null;
  const https = CFG.API_URL + '?cal=' + r.token, webcal = https.replace(/^https?:\/\//, 'webcal://');
  return { https, webcal, google: 'https://calendar.google.com/calendar/r?cid=' + encodeURIComponent(webcal) };
}
const calAskedKey = () => 'sss_cal_' + (S.user ? S.user.phone : '');
async function calPopup(first) {
  localStorage.setItem(calAskedKey(), '1');
  const ios = /iphone|ipad|ipod|macintosh/i.test(navigator.userAgent);
  $('#modalHost').innerHTML = `<div class="pop wide"><div class="ic">${VIC.cal}</div><h3>${t('calT')}</h3><p style="color:var(--mut);margin:8px 0 12px">${t('calB')}</p>
    <div id="calBox"><div class="ldots" role="status"><i></i><i></i><i></i><i></i></div></div><p class="hint">${t('calNote')}</p>
    <button class="btn ghost" id="calLater" style="margin-top:10px">${t(first ? 'calLater' : 'close')}</button></div>`;
  openOverlay(closeAll); $('#calLater').onclick = closeAll;
  const u = await calUrls(); if (!$('#calBox')) return;
  if (!u) { $('#calBox').innerHTML = `<p class="err">${t('outFail')}</p>`; return; }
  const g = `<a class="btn calbtn" href="${u.google}" target="_blank" rel="noopener"><img class="calic" src="assets/cal-google.png" alt=""> ${t('calGoogle')}</a>`, a = `<a class="btn calbtn ghost" href="${u.webcal}"><img class="calic" src="assets/cal-apple.png" alt=""> ${t('calApple')}</a>`;
  $('#calBox').innerHTML = (ios ? a + g : g + a) + `<button class="btn ghost sm" id="calCopy" style="margin-top:8px">${lico('clip')} ${t('calCopy')}</button>`;
  $('#calCopy').onclick = async () => { try { await navigator.clipboard.writeText(u.https); $('#calCopy').textContent = t('linkCopied'); } catch (e) { prompt(t('calCopy'), u.https); } };
}
function calOnboard() { if (S.user && !localStorage.getItem(calAskedKey())) setTimeout(() => { if (S.user && !$('#modalHost').innerHTML && (location.hash || '#/') === '#/') calPopup(true); }, 1200); }

/* ===== msgx.js ===== */
// Messages + projects: attach a Track Sheet project (current opportunity or past project) to a message; the message reads
// "call / WhatsApp / email <someone>" and offers the matching action for the person it is about.
const PJ = { items: null };
async function projList(force) { if (!PJ.items || force) { const r = await api('oppList'); PJ.items = r.ok ? r.items : []; } return PJ.items; }
const PAST = ['won', 'lost', 'hold'];
const projCard = (o, x = '') => o ? `<a class="pjcard" href="#/project/${esc(o.id)}" style="--sc:${STAGE_COLOR[o.stage] || '#888'}"><i class="pjic">${lico('companies')}</i><span><b>${esc(o.company)}</b><small>${t('st_' + o.stage)}${o.service ? ' · ' + esc(o.service) : ''}${o.keyPerson ? ' · ' + esc(o.keyPerson) : ''}</small></span>${x || '<em>›</em>'}</a>` : '';
// picker inside the compose popup
function projPicker(onPick) {
  const box = $('#pjBox'); let tab = 'open', q = '';
  const paint = async () => {
    const L = (await projList()).filter(o => (tab === 'open' ? !PAST.includes(o.stage) : PAST.includes(o.stage)) && (!q || [o.company, o.keyPerson, o.service].some(v => String(v || '').toLowerCase().includes(q))));
    if (!$('#pjList')) return;
    $('#pjList').innerHTML = L.length ? L.slice(0, 40).map(o => `<button type="button" class="pjrow" data-id="${esc(o.id)}" style="--sc:${STAGE_COLOR[o.stage] || '#888'}"><b>${esc(o.company)}</b><small>${t('st_' + o.stage)}${o.service ? ' · ' + esc(o.service) : ''}</small></button>`).join('') : `<div class="empty">${t('oEmpty')}</div>`;
    $('#pjList').querySelectorAll('.pjrow').forEach(b => b.onclick = () => onPick(PJ.items.find(o => o.id === b.dataset.id)));
  };
  box.innerHTML = `<div class="pjpick"><div class="tabs sm"><button type="button" data-t="open" class="on">${t('pjOpen')}</button><button type="button" data-t="past">${t('pjPast')}</button></div>
    <input type="search" id="pjQ" placeholder="${t('oSearch')}"><div id="pjList"><div class="ldots"><i></i><i></i><i></i><i></i></div></div></div>`;
  box.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; box.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b)); paint(); });
  $('#pjQ').oninput = e => { q = e.target.value.trim().toLowerCase(); paint(); };
  paint();
}
// ---------- understanding the message ----------
const normAr = s => String(s || '').toLowerCase().replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const TITLES = /^(eng|dr|mr|mrs|ms|prof|م|مهندس|مهندسه|دكتور|د|استاذ|استاذه|ا)\.?$/;
const INTENT = {
  call: /(\bcall\b|\bphone\b|\bring\b|\bcalls?\b|اتصل|اتصال|تتصل|هتتصل|كلم|تكلم|كلمه|رن|ترن|رنه)/,
  wa: /(whats ?app|\bwa\b|واتس|واتساب|وتس)/,
  mail: /(e-?mail|\bmail\b|ايميل|اميل|ميل)/,
  me: /(\bcall me\b|\bme\b|كلمني|اتصل بيا|اتصل بي|رن عليا|كلميني|ابعتلي|كلموني)/
};
function msgIntents(m, people) {
  const txt = normAr(m.body), acts = [], seen = {};
  const txtP = txt.replace(/(^|[^\p{L}])(?:لل|ل|ب|و|ف)(?=\p{L}{3})/gu, '$1');   // Arabic prefixes: لمنى / بهاني / وكريم -> منى / هاني / كريم
  const want = { call: INTENT.call.test(txt), wa: INTENT.wa.test(txt), mail: INTENT.mail.test(txt) };
  if (!want.call && !want.wa && !want.mail) return [];
  // who is it about? names / companies mentioned in the text, phone numbers written in it, else the attached project's key person, "call me" = the sender
  const found = [];
  people.forEach(p => {
    if (!p.name || !(p.phone || p.email)) return;
    const n = normAr(p.name).trim(), toks = n.split(/\s+/).filter(w => !TITLES.test(w) && w.length >= 3);
    const hit = (n.length >= 3 && txt.includes(n)) || toks.map(w => new RegExp('(^|[^\\p{L}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}])', 'u')).some(re => re.test(txt) || re.test(txtP)) || (p.company && normAr(p.company).length >= 3 && txt.includes(normAr(p.company)));
    if (hit) found.push(p);
  });
  (m.body.match(/(?:\+?\d[\d\s-]{8,14}\d)/g) || []).forEach(x => { const d = x.replace(/\D/g, ''); if (d.length >= 10) found.push({ name: x.trim(), phone: d }); });
  if (!found.length && INTENT.me.test(txt) && !m.mine) found.push({ name: m.from.name, phone: m.from.phone });
  if (!found.length && m.proj && (m.proj.phone || m.proj.email)) found.push({ name: m.proj.keyPerson || m.proj.company, phone: m.proj.phone, email: m.proj.email, company: m.proj.company });
  found.forEach(p => {
    const k = String(p.phone || p.email); if (seen[k]) return; seen[k] = 1;
    if (want.call && p.phone) acts.push(`<a class="btn sm cbtn call" href="tel:${esc(telNum(p.phone))}">${VIC.call} ${t('vCall')} ${esc(p.name)}</a>`);
    if (want.wa && p.phone) acts.push(`<a class="btn sm cbtn wa" href="https://wa.me/${esc(waNum(p.phone))}" target="_blank" rel="noopener">${VIC.wa} WhatsApp ${esc(p.name)}</a>`);
    if (want.mail && p.email) acts.push(`<a class="btn sm ghost" href="mailto:${esc(p.email)}">✉ ${esc(p.email)}</a>`);
  });
  return acts.slice(0, 6);
}
async function msgPeople(m) {   // everyone the text could be about: team members, Track Sheet contacts, the attached project
  const [projs] = await Promise.all([projList(), MSG.dir ? null : api('directory').then(r => { if (r.ok) MSG.dir = r.items; })]);
  const L = (MSG.dir || []).map(u => ({ name: u.name, phone: u.phone }));
  projs.forEach(o => { if (o.keyPerson) L.push({ name: o.keyPerson, phone: o.phone, email: o.email, company: o.company }); });
  if (m.proj && m.proj.keyPerson) L.unshift({ name: m.proj.keyPerson, phone: m.proj.phone, email: m.proj.email, company: m.proj.company });
  return L;
}
// ---------- project page: #/project/<id> (the link sent in messages) ----------
function projectPage() { return `<div class="card" id="pjView"><div class="empty">${t('loading')}</div></div>`; }
async function projectBind() {
  const id = location.hash.split('/')[2], L = await projList(true); if (!$('#pjView')) return;
  const o = L.find(x => x.id === id);
  if (!o) { $('#pjView').innerHTML = `<div class="empty">${t('notfound')}</div>`; return; }
  const row = (l, x) => x ? `<dt>${t(l)}</dt><dd>${esc(x)}</dd>` : '';
  $('#pjView').innerHTML = `<div class="mhead"><div><h1>${esc(o.company)}</h1><p class="sub" style="margin:2px 0 0">${esc(o.activity || o.service || '')}</p></div><span class="chip st" style="--sc:${STAGE_COLOR[o.stage]}">${t('st_' + o.stage)}</span></div>
    ${o.visitDate || o.commitDate ? `<div class="ovis" style="margin-bottom:10px">${o.visitDate ? `<span class="vchip up">${VIC.cal} ${t('remVisit')}: ${whenLbl(o.visitDate)} · ${fmtDay(o.visitDate)}${o.visitTime ? ' · ' + fmtTime(o.visitTime) : ''}</span>` : ''}${o.commitDate ? `<span class="vchip c">⚑ ${esc(o.commitWhat || t('oCommitH'))}: ${fmtDay(o.commitDate)}</span>` : ''}</div>` : ''}
    <dl class="tv">${row('oKey', o.keyPerson)}${row('phone', showPhone(o.phone))}${row('oEmail', o.email)}${row('oService', o.service)}${row('oLocation', o.location)}${row('oNeeds', o.needs)}${row('oNotes', o.notes)}${row('oLast', o.lastContact ? fmtDay(o.lastContact) : '')}${row('vOwner', o.ownerName)}</dl>${mapCardHTML(o, o.location)}
    <div class="vacts">${o.mapUrl ? `<a class="btn sm" href="${esc(mapDir(o))}" target="_blank" rel="noopener">${GPIN} ${t('mpDir')}</a>` : ''}${contactBtns({ kind: 'visit', date: o.visitDate, time: o.visitTime, person: o.keyPerson, phone: o.phone, company: o.company }).replace(/\?text=[^"]*/, '')}
      ${o.email ? `<a class="btn sm ghost" href="mailto:${esc(o.email)}">✉ ${t('oEmail')}</a>` : ''}${o.reportId ? `<a class="btn sm ghost" href="#/report/${esc(o.reportId)}">${lico('file')} ${t('vReport')}</a>` : ''}
      <button class="btn sm ghost" id="pjSend">${lico('clip')} ${t('pjSend')}</button><button class="btn sm ghost" id="pjShare">${SHARE_IC} ${t('share')}</button>${o.shared && o.canEdit ? `<button class="btn sm ghost no" id="pjStop">${t('shStop')}</button>` : ''}${o.canEdit ? `<button class="btn sm" id="pjEdit">${t('edit')}</button>` : ''}<a class="btn sm ghost" href="#/library/track">${lico('track')} ${t('lib_track')}</a></div>`;
  $('#pjSend').onclick = () => composeMsg(null, o);
  $('#pjShare').onclick = () => oppShareGo(o, $('#pjShare'));
  if ($('#pjStop')) $('#pjStop').onclick = async () => { await oppShareStop(o, $('#pjStop')); $('#pjStop') && $('#pjStop').remove(); };
  if ($('#pjEdit')) $('#pjEdit').onclick = () => { OPP.ro = false; oppPop(o); };
}

/* ===== push.js ===== */
// Phone notifications (Web Push). The server pushes an empty message; sw.js asks pushPending and shows the reminder with Call / WhatsApp buttons.
const PUSH_BELL = '<svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/><path d="M19 3l2 2M5 3L3 5"/></svg>';
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent);
const pushOk = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
const u8key = b => { const s = atob(b.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b.length + 3) % 4)); return Uint8Array.from(s, c => c.charCodeAt(0)); };
let authSig = '';
function authSync() {   // the service worker cannot read localStorage: keep token + API + language in a small cache entry
  if (!('caches' in window)) return; const sig = (S.token || '') + lang; if (sig === authSig) return; authSig = sig;
  caches.open('sss-auth').then(c => S.token ? c.put('/__auth', new Response(JSON.stringify({ token: S.token, api: CFG.API_URL, lang }), { headers: { 'Content-Type': 'application/json' } })) : c.delete('/__auth')).catch(() => {});
}
async function pushSubNow() { if (!pushOk()) return null; const reg = await navigator.serviceWorker.getRegistration(); return reg ? reg.pushManager.getSubscription() : null; }
async function pushState() {
  if (!pushOk()) return isIOS() && !isStandalone() ? 'ios' : 'none';
  if (Notification.permission === 'denied') return 'blocked';
  return Notification.permission === 'granted' && (await pushSubNow()) ? 'on' : 'off';
}
async function pushEnable() {   // must run from a tap (the browser asks for permission)
  if (!pushOk()) return { ok: false, error: isIOS() && !isStandalone() ? 'puIos' : 'puNoSupport' };
  const perm = await Notification.requestPermission(); if (perm !== 'granted') return { ok: false, error: 'puBlocked' };
  const k = await api('pushKey'); if (!k.ok) return { ok: false, error: 'puWait' };
  try {
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8key(k.key) });
    const r = await api('pushSub', { sub: sub.toJSON(), ua: navigator.userAgent }); if (!r.ok) return { ok: false, error: 'puWait' };
    localStorage.setItem('sss_push_' + S.user.phone, '1'); return { ok: true };
  } catch (e) { return { ok: false, error: 'puFail' }; }
}
async function pushResync() {   // keeps the server's copy of this phone's subscription fresh (reinstalls, renewed endpoints)
  try { if (S.user && pushOk() && Notification.permission === 'granted') { const sub = await pushSubNow(); if (sub) api('pushSub', { sub: sub.toJSON(), ua: navigator.userAgent }); } } catch (e) {}
}
const pushWanted = () => S.user && ['sales', 'admin'].includes(S.user.role);   // reminders go to sales (and admin) — others aren't asked
function pushOnboard() {
  if (!pushWanted() || localStorage.getItem('sss_push_' + S.user.phone) || !localStorage.getItem(calAskedKey())) return;
  pushState().then(st => {
    if (st === 'on' || st === 'blocked' || st === 'none') return;
    setTimeout(() => {
      if (!S.user || $('#modalHost').innerHTML || (location.hash || '#/') !== '#/') return;
      $('#modalHost').innerHTML = `<div class="pop pupop"><div class="ic pu">${PUSH_BELL}</div><h3>${t('puT')}</h3><p class="hint">${t('puSub')}</p>
        <div class="pudemo"><b>🚩 ${t('remT')} · 10:00 — ${t('remVisit')}</b><small>Abu Qir Fertilizers · Eng. Hany</small><span><i>📞 ${t('vCall')}</i><i>💬 WhatsApp</i></span></div>
        ${st === 'ios' ? `<p class="hint">${t('puIos')}</p>` : ''}<div class="err" id="puE"></div>
        <div class="row2"><button class="btn ghost" id="puL">${t('puLater')}</button>${st === 'ios' ? '' : `<button class="btn" id="puY">${t('puOn')}</button>`}</div></div>`;
      openOverlay(closeAll);
      $('#puL').onclick = () => { localStorage.setItem('sss_push_' + S.user.phone, 'later'); closeAll(); };
      if ($('#puY')) $('#puY').onclick = async () => { btnBusy($('#puY'), true, ''); const r = await pushEnable(); btnBusy($('#puY'), false);
        if (!r.ok) return ($('#puE').textContent = t(r.error)); closeAll(); modal(CHECK, t('puDone'), t('puDoneB')); };
    }, 1500);
  });
}
async function pushCard() {   // My Account
  const box = $('#aPush'); if (!box) return;
  const st = await pushState();
  box.innerHTML = st === 'on' ? `<div class="chip ok">✓ ${t('puIsOn')}</div><button class="btn ghost sm" id="puTest">${t('puTest')}</button>`
    : st === 'blocked' ? `<p class="hint">${t('puBlocked')}</p>` : st === 'ios' ? `<p class="hint">${t('puIos')}</p>` : st === 'none' ? `<p class="hint">${t('puNoSupport')}</p>`
    : `<button class="btn" id="puOn">${t('puOn')}</button>`;
  box.insertAdjacentHTML('beforeend', '<div class="err" id="puE"></div>');
  if ($('#puOn')) $('#puOn').onclick = async () => { btnBusy($('#puOn'), true); const r = await pushEnable(); if (!r.ok) { btnBusy($('#puOn'), false); return ($('#puE').textContent = t(r.error)); } pushCard(); };
  if ($('#puTest')) $('#puTest').onclick = async () => { btnBusy($('#puTest'), true, ''); const r = await api('pushTest'); btnBusy($('#puTest'), false); $('#puE').textContent = r.ok ? t('puTestSent') : t('puWait'); $('#puE').classList.toggle('okmsg', r.ok); };
}
// #/call/<number>: opened from the notification's Call button when the phone won't dial straight from the notification
function callPage() {
  const tel = decodeURIComponent(location.hash.split('/')[2] || '').replace(/[^\d+]/g, '');
  return `<div class="card callpg"><h1>${t('cnH')}</h1><a class="btn callbig" id="cnGo" href="tel:${esc(tel)}">${VIC.call}<span>${esc(showPhone(tel))}</span></a><p class="hint">${t('cnTap')}</p></div>`;
}
function callBind() { const a = $('#cnGo'); if (a) setTimeout(() => { try { location.href = a.href; } catch (e) {} }, 300); }

/* ===== share.js ===== */
// Share a Track Sheet project: a link (#/p/<token>) that opens a read-only page — no login, nothing can be changed.
const SHARE_IC = '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.9l7.6-4.3M8.2 13.1l7.6 4.3"/></svg>';
const shareUrl = tok => location.origin + location.pathname + '#/p/' + tok;
async function oppShareGo(o, btn) {
  btnBusy(btn, true, ''); const r = await api('oppShare', { id: o.id }); btnBusy(btn, false);
  if (!r.ok) return modal(WARN, t('share'), t(r.error) || r.error);
  o.shared = true; await shareLink(o.company + ' — ArabianSSS', shareUrl(r.token));
}
async function oppShareStop(o, btn) {
  btnBusy(btn, true); const r = await api('oppShare', { id: o.id, stop: true }); btnBusy(btn, false);
  if (!r.ok) return modal(WARN, t('share'), t(r.error) || r.error);
  o.shared = false; modal(CHECK, t('shStop'), t('shStopped')); if (PJ.items) PJ.items = null;
}
function pubPage() { return `<div class="card pubv" id="pubView"><div class="empty">${t('loading')}</div></div>`; }
async function pubBind() {
  const tok = location.hash.split('/')[2] || '', r = await api('oppPublic', { token: tok }), box = $('#pubView'); if (!box) return;
  if (!r.ok) { box.innerHTML = `<div class="empty">${WARN}<p>${t('shExpired')}</p></div>${S.user ? '' : `<a class="btn ghost" href="#/">${t('shLogin')}</a>`}`; return; }
  const o = r.item, row = (l, x) => x ? `<dt>${t(l)}</dt><dd>${esc(x)}</dd>` : '';
  box.innerHTML = `<div class="pubtag"><span>${SHARE_IC} ${t('shH')}</span><em>${LOCK} ${t('shRo')}</em></div>
    <div class="mhead"><div><h1>${esc(o.company)}</h1><p class="sub" style="margin:2px 0 0">${esc(o.activity || o.service || '')}</p></div><span class="chip st" style="--sc:${STAGE_COLOR[o.stage] || '#888'}">${t('st_' + o.stage)}</span></div>
    ${o.visitDate ? `<div class="ovis" style="margin-bottom:10px"><span class="vchip up">${VIC.cal} ${t('remVisit')}: ${fmtDay(o.visitDate)}${o.visitTime ? ' · ' + fmtTime(o.visitTime) : ''}</span></div>` : ''}
    <dl class="tv">${row('oKey', o.keyPerson)}${row('phone', showPhone(o.phone))}${row('oEmail', o.email)}${row('oService', o.service)}${row('oLocation', o.location)}${row('oNeeds', o.needs)}${row('shBy', o.ownerName)}</dl>
    ${mapCardHTML(o, o.location)}
    <div class="vacts">${S.user ? `<a class="btn sm" href="#/project/${esc(o.id)}">${t('shTeam')}</a>` : `<a class="btn sm ghost" href="#/">${t('shLogin')}</a>`}</div>`;
}
// button loading state: spinner + label, disabled until done
function btnBusy(b, on, label) {
  if (!b) return;
  if (on) { if (b.classList.contains('busy')) return; b.dataset.html = b.innerHTML; b.disabled = true; b.classList.add('busy'); b.innerHTML = `<i class="bspin"></i>${label === undefined ? t('saving') : label}`; }
  else if (b.classList.contains('busy')) { b.classList.remove('busy'); b.disabled = false; b.innerHTML = b.dataset.html || ''; }
}

/* ===== maps.js ===== */
// Opportunity location from Google Maps (no API key): GPS pin, or a link copied from the Google Maps app/site. Saved as mapUrl (+ "lat,lng" when known).
const GPIN = '<svg class="gpin" viewBox="0 0 24 24"><path d="M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7z" fill="#ea4335"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>';
const MAP_RE = /^https:\/\/((www\.)?google\.[a-z.]{2,8}\/maps|maps\.google\.[a-z.]{2,8}\/|maps\.app\.goo\.gl\/|goo\.gl\/maps\/)[^\s"'<>]*$/i;
function mapLLFrom(u) {
  u = decodeURIComponent(String(u || '').replace(/\+/g, ' '));
  const m = u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || u.match(/[?&](?:q|query|ll|destination|center|daddr)=(?:loc:)?\s*(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)/) || u.match(/@(-?\d{1,2}\.\d+),(-?\d{1,3}\.\d+)/);
  return m ? (+m[1]).toFixed(6) + ',' + (+m[2]).toFixed(6) : '';
}
const mapPlace = u => { const m = String(u || '').match(/\/maps\/place\/([^/@?]+)/); try { return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')).trim() : ''; } catch (e) { return ''; } };
const mapEmbed = q => `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=15&output=embed`;
const mapDir = o => o.mapLL ? `https://www.google.com/maps/dir/?api=1&destination=${o.mapLL}` : o.mapUrl;
function mapCardHTML(o, label, removable) {
  if (!o || !o.mapUrl) return '';
  const q = o.mapLL || label || '';
  return `<div class="mapcard">${q ? `<iframe loading="lazy" src="${esc(mapEmbed(q))}" title="${esc(label || 'map')}" referrerpolicy="no-referrer-when-downgrade"></iframe>` : ''}
    <div class="mapbar"><span><b>${GPIN}<em>${esc(label || t('mpSet'))}</em></b>${o.mapLL ? `<small>${esc(o.mapLL)}</small>` : ''}</span>
    <a class="btn sm ghost" href="${esc(o.mapUrl)}" target="_blank" rel="noopener">${t('mpOpenIn')}</a>${removable ? `<button type="button" class="pjx" id="mpX" aria-label="${t('pjRemove')}">×</button>` : ''}</div></div>`;
}
// the field under "Location" in the opportunity form; state lives in `st` {mapUrl, mapLL}
function mapField(host, st, ro) {
  const loc = () => ($('#oLo') ? $('#oLo').value.trim() : ''), co = () => ($('#oCo') ? $('#oCo').value.trim() : '');
  const draw = () => {
    host.innerHTML = mapCardHTML(st, loc(), !ro) + (ro || st.mapUrl ? '' : `<div class="maptools"><button type="button" class="btn ghost sm" id="mpGps">${VIC.pin} ${t('mpGps')}</button><button type="button" class="btn ghost sm" id="mpG">${GPIN} ${t('mpPick')}</button></div>
      <div class="mppanel" id="mpPanel" hidden><ol><li>${t('mpStep1')}</li><li>${t('mpStep2')}</li></ol>
        <a class="btn sm" id="mpOpen" href="https://www.google.com/maps" target="_blank" rel="noopener">${GPIN} ${t('mpOpenG')}</a>
        <div class="mppaste"><input id="mpUrl" inputmode="url" autocomplete="off" placeholder="${t('mpPasteH')}">${navigator.clipboard && navigator.clipboard.readText ? `<button type="button" class="btn sm ghost" id="mpPaste">${t('mpPaste')}</button>` : ''}</div></div><div class="err" id="mpErr"></div>`);
    if (ro) return;
    if ($('#mpX')) $('#mpX').onclick = () => { st.mapUrl = st.mapLL = ''; draw(); };
    if (!$('#mpG')) return;
    $('#mpG').onclick = () => { const pn = $('#mpPanel'); pn.hidden = !pn.hidden; if (!pn.hidden) $('#mpUrl').focus(); };
    $('#mpOpen').onclick = () => { const q = loc() || co(); $('#mpOpen').href = q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) : 'https://www.google.com/maps'; };
    const take = txt => {
      const u = (String(txt || '').match(/https?:\/\/\S+/) || [''])[0].replace(/[),.]+$/, '');
      if (!u) return false;
      if (!MAP_RE.test(u)) { $('#mpErr').textContent = t('mpBad'); return false; }
      st.mapUrl = u; st.mapLL = mapLLFrom(u);
      const nm = mapPlace(u) || String(txt).replace(u, '').trim().split('\n')[0].slice(0, 160);
      if (!loc() && nm && $('#oLo')) $('#oLo').value = nm;
      draw(); return true;
    };
    $('#mpUrl').oninput = e => { $('#mpErr').textContent = ''; take(e.target.value); };
    if ($('#mpPaste')) $('#mpPaste').onclick = async () => { try { const x = await navigator.clipboard.readText(); if (!take(x)) $('#mpUrl').value = x; } catch (e) { $('#mpUrl').focus(); } };
    $('#mpGps').onclick = () => {
      if (!navigator.geolocation) return ($('#mpErr').textContent = t('mpGpsFail'));
      $('#mpErr').textContent = t('mpGpsWait');
      navigator.geolocation.getCurrentPosition(p => {
        st.mapLL = p.coords.latitude.toFixed(6) + ',' + p.coords.longitude.toFixed(6);
        st.mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + st.mapLL; draw();
      }, () => { if ($('#mpErr')) $('#mpErr').textContent = t('mpGpsFail'); }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
    };
  };
  draw();
  if (!ro && $('#oLo')) $('#oLo').addEventListener('change', () => { if (st.mapUrl && !st.mapLL) draw(); });   // preview follows the typed place name
}

/* ===== voice.js ===== */
// Voice notes in messages: record (MediaRecorder) -> base64 -> server keeps it in a PRIVATE Drive folder -> recipient streams it via msgVoice.
const VN = { cache: {}, max: 180 };
const fmtDur = s => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const vnMime = () => !window.MediaRecorder || !navigator.mediaDevices ? null
  : ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus'].find(m => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
const blobB64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(b); });
const VN_PLAY = '<svg class="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 001.5.86l10.4-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z"/></svg><svg class="i-pause" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>';
function vnRecorder(host, onState) {
  let rec = null, stream = null, chunks = [], t0 = 0, tick = 0, clip = null, ac = null, an = null, keep = false;
  const idle = () => {
    host.innerHTML = clip ? `<div class="vnclip">${vnPlayerHTML('vnPrev', clip.dur)}<button type="button" class="pjx" id="vnDel" aria-label="${t('vnDelete')}">×</button></div>` : '';
    if (clip) { vnPlayerBind('vnPrev', clip.dur, () => Promise.resolve(clip.url)); $('#vnDel').onclick = () => { URL.revokeObjectURL(clip.url); clip = null; idle(); }; }
    onState(clip ? 'clip' : 'idle');
  };
  const release = () => { clearInterval(tick); if (stream) stream.getTracks().forEach(x => x.stop()); stream = null; if (ac) ac.close().catch(() => {}); ac = an = null; };
  const stop = (k = true) => { keep = k; if (rec && rec.state !== 'inactive') rec.stop(); else release(); };
  const start = async () => {
    const mime = vnMime();
    if (mime === null) { host.innerHTML = `<div class="err">${t('vnNoSupport')}</div>`; return; }
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { host.innerHTML = `<div class="err">${t('vnDenied')}</div>`; return; }
    chunks = []; keep = false;
    try { rec = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 32000 } : undefined); } catch (e) { rec = new MediaRecorder(stream); }
    rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    rec.onstop = () => {
      const dur = (Date.now() - t0) / 1000; release();
      if (keep && chunks.length && dur >= 1) { const blob = new Blob(chunks, { type: (rec.mimeType || mime || 'audio/webm').split(';')[0] }); clip = { blob, dur, mime: blob.type, url: URL.createObjectURL(blob) }; }
      idle();
    };
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); an = ac.createAnalyser(); an.fftSize = 256; ac.createMediaStreamSource(stream).connect(an); } catch (e) { an = null; }
    rec.start(250); t0 = Date.now(); onState('rec');
    host.innerHTML = `<div class="vnrec"><i class="vndot"></i><b id="vnT">0:00</b><span class="vnwave" id="vnW">${'<i></i>'.repeat(24)}</span>
      <button type="button" class="vnic no" id="vnCancel" aria-label="${t('cancel')}">×</button><button type="button" class="btn sm" id="vnStop">${t('vnStop')}</button></div>`;
    const buf = an ? new Uint8Array(an.fftSize) : null, lv = Array(24).fill(0.08);
    tick = setInterval(() => {
      const el = $('#vnT'); if (!el) return stop(false);          // popup closed while recording -> drop it, free the mic
      const s = (Date.now() - t0) / 1000; el.textContent = fmtDur(s);
      if (buf) { an.getByteTimeDomainData(buf); let q = 0; for (const v of buf) q += (v - 128) * (v - 128); lv.shift(); lv.push(Math.min(1, Math.sqrt(q / buf.length) / 40 + 0.08)); }
      else { lv.shift(); lv.push(0.15 + Math.random() * 0.5); }
      document.querySelectorAll('#vnW i').forEach((b, i) => b.style.transform = `scaleY(${lv[i]})`);
      if (s >= VN.max) stop(true);
    }, 100);
    $('#vnStop').onclick = () => stop(true); $('#vnCancel').onclick = () => stop(false);
  };
  return { start, stop, get clip() { return clip; }, recording: () => !!(rec && rec.state === 'recording') };
}
const vnPlayerHTML = (id, dur) => `<div class="vnp" id="${id}"><button type="button" class="vnplay" aria-label="Play">${VN_PLAY}</button><span class="vnbar"><i></i></span><time>${fmtDur(dur)}</time></div>`;
function vnPlayerBind(id, dur, getUrl) {
  const el = document.getElementById(id); if (!el) return;
  const btn = el.querySelector('.vnplay'), bar = el.querySelector('.vnbar'), fill = bar.querySelector('i'), tm = el.querySelector('time');
  let au = null, busy = false;
  const D = () => (au && isFinite(au.duration) && au.duration > 0 ? au.duration : dur || 1);
  const fail = () => { el.classList.remove('on', 'ld'); el.classList.add('bad'); tm.textContent = t('vnFail'); };
  const load = async () => {
    if (au) return au; if (busy) return null; busy = true; el.classList.add('ld');
    let url = null; try { url = await getUrl(); } catch (e) {} busy = false; el.classList.remove('ld');
    if (!url) { fail(); return null; }
    au = new Audio(url); au.preload = 'auto';
    au.onplay = () => el.classList.add('on'); au.onpause = () => el.classList.remove('on');
    au.onended = () => { el.classList.remove('on'); fill.style.width = '0'; tm.textContent = fmtDur(dur); };
    au.ontimeupdate = () => { fill.style.width = Math.min(100, au.currentTime / D() * 100) + '%'; tm.textContent = fmtDur(au.currentTime); };
    au.onerror = fail; return au;
  };
  btn.onclick = async () => { const a = await load(); if (!a) return; if (!a.paused) return a.pause(); document.querySelectorAll('audio').forEach(x => x.pause()); a.play().catch(fail); };
  bar.onclick = async e => {
    const a = await load(); if (!a) return; const r = bar.getBoundingClientRect();
    let f = (e.clientX - r.left) / r.width; if (getComputedStyle(bar).direction === 'rtl') f = 1 - f;
    a.currentTime = Math.max(0, Math.min(1, f)) * D(); if (a.paused) a.play().catch(fail);
  };
}
async function vnRemote(id) {   // message id -> blob: URL (cached for the session)
  if (VN.cache[id]) return VN.cache[id];
  const r = await api('msgVoice', { id }); if (!r.ok) throw r.error;
  const bin = atob(r.data), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  return (VN.cache[id] = URL.createObjectURL(new Blob([u8], { type: r.mime })));
}

/* ===== log.js ===== */
// Phase 9: edit history (report / offer pages) + admin Activity log (#/log)
const LOG_ENT = ['report', 'offer', 'opportunity', 'library', 'user'];
const LOG = { items: [], ent: '' };
const logHref = x => x.entity === 'report' ? '#/report/' + x.entityId : x.entity === 'offer' ? '#/offer/' + x.entityId : x.entity === 'library' ? '#/library' : x.entity === 'opportunity' ? '#/library/track' : '';
const fieldName = k => { const m = { client: 'trClient', plant: 'trPlant', ref: 'trRef', rev: 'trRev', date: 'trDate', status: 'trStatus', objective: 'trObj', hypotheses: 'trHyp', optional: 'trOpt', preparedFor: 'ofPrepFor', title: 'ofTitle', subtitle: 'ofSubtitle', total: 'ofGrand', company: 'oCompany', stage: 'oStage', notes: 'oNotes' }; return m[k] && t(m[k]) !== m[k] ? t(m[k]) : k; };
function logItemHTML(x, withLabel) {
  const ch = x.changes ? Object.keys(x.changes) : [];
  const href = withLabel ? logHref(x) : '';
  return `<div class="lgi ${'a_' + x.action}"><div class="lgt"><b>${t('act_' + x.action)}</b>${withLabel ? ` · <span class="lge">${t('ent_' + x.entity)}</span> ${href ? `<a href="${href}">${esc(x.label)}</a>` : esc(x.label)}` : ''}</div>
    <small>${esc(x.byName)} (${t(x.byRole)}) · ${fmtDate(x.at)}</small>
    ${ch.length ? `<details><summary>${ch.length} ${t('fieldsChanged')}</summary>${ch.map(k => `<div class="lgc"><span>${esc(fieldName(k))}</span><del>${esc(String(x.changes[k][0]).slice(0, 140)) || '—'}</del><ins>${esc(String(x.changes[k][1]).slice(0, 140)) || '—'}</ins></div>`).join('')}</details>` : ''}</div>`;
}
async function histLoad(entity, id) {
  const r = await api('logList', { entity, entityId: id }); const box = $('#histBox'); if (!box || !r.ok || !r.items.length) return;
  box.innerHTML = `<div class="trsec"><h3>${t('history')}</h3><div class="lgl">${r.items.map(x => logItemHTML(x, false)).join('')}</div></div>`;
}
function logPage() {
  if (S.user.role !== 'admin') return `<div class="card"><p class="soon">${t('forbidden')}</p></div>`;
  return `<div class="sales"><div class="mhead"><div><h1>${t('activity')}</h1><p class="sub" style="margin:2px 0 0">${t('activitySub')}</p></div></div>
    <div class="osum" id="lgF"><button class="ochip on" data-e="">${t('all')}</button>${LOG_ENT.map(e => `<button class="ochip" data-e="${e}">${t('ent_' + e)}</button>`).join('')}</div>
    <div class="card lgl" id="lgList"><div class="empty">${t('loading')}</div></div></div>`;
}
async function logBind() {
  if (S.user.role !== 'admin') return;
  document.querySelectorAll('#lgF button').forEach(b => b.onclick = () => { LOG.ent = b.dataset.e; document.querySelectorAll('#lgF button').forEach(x => x.classList.toggle('on', x === b)); logPaint(); });
  const r = await api('logList'); if (!$('#lgList')) return;
  if (!r.ok) { if (r.error === 'auth') return logout(); $('#lgList').innerHTML = `<div class="empty">${esc(t(r.error) || r.error)}</div>`; return; }
  LOG.items = r.items; logPaint();
}
function logPaint() {
  const L = LOG.items.filter(x => !LOG.ent || x.entity === LOG.ent);
  $('#lgList').innerHTML = L.length ? L.map(x => logItemHTML(x, true)).join('') : `<div class="empty">${t('logEmpty')}</div>`;
}

/* ===== work.js ===== */
// Home "Continue your work": local drafts of unfinished forms + per-department to-do items.
// Drafts: report/offer forms autosave to localStorage (per user) on every real change; cleared on successful submit.
const draftsKey = () => 'sss_drafts_' + (S.user ? S.user.phone : '');
const draftsAll = () => { try { return JSON.parse(localStorage.getItem(draftsKey()) || '{}'); } catch (e) { return {}; } };
const draftGet = k => draftsAll()[k] || null;
function draftPut(k, rec) { const a = draftsAll(); a[k] = rec; try { localStorage.setItem(draftsKey(), JSON.stringify(a)); return true; } catch (e) { return false; } }
function draftDel(k) { const a = draftsAll(); if (!(k in a)) return; delete a[k]; localStorage.setItem(draftsKey(), JSON.stringify(a)); }
// watch a form: typing, dropdown picks, rows/photos added or removed => save 700ms later
function draftWatch(root, k, meta, collect) {
  if (!root) return; let tm = 0;
  const save = () => { clearTimeout(tm); tm = setTimeout(() => {
    if (!document.body.contains(root)) return;
    const data = collect(), rec = { ...meta(data), at: Date.now(), data };
    if (!draftPut(k, rec) && data.photos) { data.photos = data.photos.filter(p => p.url); draftPut(k, rec); }   // too big for storage: keep text, drop new photos
  }, 700); };
  root.addEventListener('input', save); root.addEventListener('change', save);
  new MutationObserver(save).observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-v'] });
}
function draftNote(root, k) {   // "draft restored · Discard" line on top of a restored form
  if (!root) return;
  root.insertAdjacentHTML('afterbegin', `<p class="hint drest">${t('draftRestored')} <button type="button" class="lnk" id="drDel">${t('wkDiscard')}</button></p>`);
  $('#drDel').onclick = () => { draftDel(k); render(); };
}
const sameP = (a, b) => String(a || '').replace(/^0+/, '') === String(b || '').replace(/^0+/, '');
function ago(ms) {
  const s = Math.round((ms - Date.now()) / 1000), rtf = new Intl.RelativeTimeFormat(lang === 'ar' ? 'ar-EG' : 'en', { numeric: 'auto' });
  for (const [u, n] of [['day', 86400], ['hour', 3600], ['minute', 60]]) if (Math.abs(s) >= n) return rtf.format(Math.round(s / n), u);
  return rtf.format(0, 'minute');
}
const WK_IC = {
  draft: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>', req: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 14h6M13 11v6"/>',
  rep: LI.technical, off: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>', opp: '<path d="M4 18l5-5 4 4 7-8M15 9h5v5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>', lib: LI.documents
};
// one row: colored icon, title, sub line, action buttons [{l, href} | {l, on:fn} | {l, del:key}]
function wkRow(c, ic, title, sub, acts) {
  return `<div class="wrow" style="--sc:${c}"><i class="wic"><svg viewBox="0 0 24 24">${WK_IC[ic]}</svg></i><div class="wtx"><b>${esc(title)}</b><small>${sub}</small></div><span class="wact">${acts.map(a =>
    a.href ? `<a class="btn sm ${a.ghost ? 'ghost' : ''}" href="${a.href}">${a.l}</a>` : a.del ? `<button class="btn sm ghost wdel" data-dk="${esc(a.del)}">${a.l}</button>` : `<button class="btn sm" data-fn="${a.fn}">${a.l}</button>`).join('')}</span></div>`;
}
const DRAFT_LBL = { 'report:new': 'wkDraftRep', 'report:edit': 'wkDraftEditRep', 'offer:new': 'wkDraftOff', 'offer:edit': 'wkDraftEditOff' };
async function homeWork() {
  const box = $('#homeWork'), u = S.user; if (!box || !u) return;
  const drafts = Object.entries(draftsAll()).sort((a, b) => b[1].at - a[1].at).map(([k, d]) => wkRow('#8b5cf6', 'draft', d.label || t('wkDraft'),
    `${t(DRAFT_LBL[k.split(':').slice(0, 2).join(':')] || 'wkDraft')} · ${t('wkSaved')} ${ago(d.at)}`, [{ l: t('wkDiscard'), del: k }, { l: t('wkContinue'), href: d.route }]));
  const fns = {}, paint = (rows, extra = '', loading) => {
    if (!$('#homeWork')) return;
    box.innerHTML = `<div class="card wk"><h3>${t('wkH')}</h3>${rows.length ? `<div class="wlist">${rows.slice(0, 10).join('')}</div>` : loading ? '' : `<div class="empty">${t('wkNone')}</div>`}
      ${rows.length > 10 ? `<a class="wkmore" href="#/hub">+${rows.length - 10} ${t('wkMore')}</a>` : ''}${loading ? '<div class="ldots" role="status"><i></i><i></i><i></i><i></i></div>' : ''}</div>${extra}`;
    box.querySelectorAll('.wdel').forEach(b => b.onclick = () => { if (!b.classList.contains('sure')) { b.classList.add('sure'); b.textContent = t('wkDiscardQ'); return; } draftDel(b.dataset.dk); homeWork(); });
    box.querySelectorAll('[data-fn]').forEach(b => b.onclick = () => fns[b.dataset.fn]());
  };
  paint(drafts, '', true);
  const role = u.role, rows = [...drafts]; let extra = '';
  const calls = role === 'technical' ? ['reqList', 'trList'] : role === 'financial' ? ['offList', 'trList'] : role === 'sales' ? ['oppList'] : role === 'admin' ? ['offList', 'notifications', 'logList'] : [];
  const res = await Promise.all(calls.map(a => api(a))); if (!$('#homeWork')) return;
  const bad = res.find(r => !r.ok); if (bad && bad.error === 'auth') return logout();
  const R = Object.fromEntries(calls.map((a, i) => [a, res[i].ok ? res[i].items : []]));
  if (role === 'technical') {
    R.reqList.filter(q => q.status === 'open').forEach(q => rows.push(wkRow('#d9822b', 'req', q.company, `${t('wkReq')} · ${esc(q.work)} · ${esc(q.createdByName)}`, [{ l: t('wkStart'), href: '#/report/new/' + encodeURIComponent(q.id) }])));
    R.trList.filter(r => r.oppId && r.status !== 'issued').sort((a, b) => (a.visitDate < b.visitDate ? -1 : 1)).forEach(r => rows.push(wkRow('#d9822b', 'rep', r.client, `${t('visitRep')} · ${whenLbl(r.visitDate)}${r.visitTime ? ' ' + fmtTime(r.visitTime) : ''}`, [{ l: t('wkView'), href: '#/report/' + r.id, ghost: 1 }, { l: t('wkFinish'), href: '#/report/edit/' + r.id }])));
    R.trList.filter(r => sameP(r.createdBy, u.phone) && r.status !== 'issued' && !r.oppId).forEach(r => rows.push(wkRow('#3b82c4', 'rep', r.client, `${t('wkRepOpen')} · ${t('stat_' + r.status)} · ${esc(eqLabel(r))}`, [{ l: t('wkView'), href: '#/report/' + r.id, ghost: 1 }, { l: t('wkFinish'), href: '#/report/edit/' + r.id }])));
  } else if (role === 'financial') {
    const mine = R.offList.filter(o => sameP(o.createdBy, u.phone));
    mine.filter(o => o.status === 'rejected').forEach(o => rows.push(wkRow('#e5484d', 'off', o.preparedFor, `${t('wkRejected')} · ${esc(o.title)}`, [{ l: t('wkFix'), href: '#/offer/edit/' + o.id }])));
    const has = new Set(R.offList.map(o => o.reportId).filter(Boolean));
    R.trList.filter(r => !has.has(r.id)).forEach(r => rows.push(wkRow('#3f9d1f', 'rep', r.client, `${t('wkNoOffer')} · ${esc(r.ref || eqLabel(r))}`, [{ l: t('wkView'), href: '#/report/' + r.id, ghost: 1 }, { l: t('wkCreate'), href: '#/offer/new/' + r.id }])));
    mine.filter(o => o.status === 'pending').forEach(o => rows.push(wkRow('#d9822b', 'off', o.preparedFor, `${t('wkPending')} · ${money(o.total)} ${esc(o.currency)}`, [{ l: t('wkView'), href: '#/offer/' + o.id, ghost: 1 }])));
  } else if (role === 'sales') {
    const days = o => o.lastContact ? Math.floor((Date.now() - new Date(o.lastContact + 'T12:00:00')) / 864e5) : 1e9;
    R.oppList.filter(o => !['won', 'lost', 'hold'].includes(o.stage) && (!o.ownerPhone || sameP(o.ownerPhone, u.phone)) && days(o) >= 7).sort((a, b) => days(b) - days(a))
      .forEach(o => { fns['o' + o.id] = () => { OPP.openId = o.id; location.hash = '#/hub'; };
        rows.push(wkRow(STAGE_COLOR[o.stage] || '#888', 'opp', o.company, `${t('st_' + o.stage)} · ${days(o) >= 1e9 ? t('wkNoContact') : days(o) + ' ' + t('wkDays')}`, [{ l: t('wkFollow'), fn: 'o' + o.id }])); });
  } else if (role === 'admin') {
    R.offList.filter(o => o.status === 'pending').forEach(o => rows.push(wkRow('#d9822b', 'off', o.preparedFor, `${t('wkApprove')} · ${esc(o.title)} · ${money(o.total)} ${esc(o.currency)}`, [{ l: t('wkReview'), href: '#/offer/' + o.id }])));
    const pend = ty => R.notifications.filter(n => n.type === ty && n.status === 'pending').length;
    fns.bell = openNotifs;
    if (pend('registration')) rows.push(wkRow('#3b82c4', 'user', t('wkUsers'), `${pend('registration')} · ${t('wkApprove')}`, [{ l: t('wkReview'), fn: 'bell' }]));
    if (pend('library')) rows.push(wkRow('#8b5cf6', 'lib', t('wkLibReq'), `${pend('library')} · ${t('wkApprove')}`, [{ l: t('wkReview'), fn: 'bell' }]));
    if (R.logList.length) extra = `<div class="card wk"><div class="mhead"><h3>${t('wkRecent')}</h3><a class="btn ghost sm" href="#/log">${t('wkAll')}</a></div><div class="lgl">${R.logList.slice(0, 5).map(x => logItemHTML(x, true)).join('')}</div></div>`;
  }
  paint(rows, extra);
}

/* ===== gsearch.js ===== */
// Admin only: one search over projects, files, technical reports, offers and report requests (My Hub + Library home).
// Works on what the existing list APIs return; matching runs in the browser, so results follow each keystroke.
Object.assign(I18N.en, { gsPh: 'Search everything: projects, files, reports, offers…', gsHint: 'Company, person, phone, ref, file name, service, notes…', gsNone: 'Nothing matches', gsFail: 'Could not load', gsRetry: 'Retry', gsMore: 'Show all', gsIn: 'Show in section', gsStart: 'Open request',
  gs_project: 'Projects', gs_file: 'Files', gs_report: 'Reports', gs_offer: 'Offers', gs_req: 'Requests' });
Object.assign(I18N.ar, { gsPh: 'ابحث في كل حاجة: مشاريع، ملفات، تقارير، عروض…', gsHint: 'شركة، شخص، تليفون، رقم مرجعي، اسم ملف، خدمة، ملاحظات…', gsNone: 'مفيش نتايج', gsFail: 'تعذر تحميل', gsRetry: 'حاول تاني', gsMore: 'عرض الكل', gsIn: 'اعرضه في القسم', gsStart: 'افتح الطلب',
  gs_project: 'المشاريع', gs_file: 'الملفات', gs_report: 'التقارير', gs_offer: 'العروض', gs_req: 'الطلبات' });

const GS_KINDS = ['project', 'file', 'report', 'offer', 'req'];
const GS_API = { project: 'oppList', file: 'libList', report: 'trList', offer: 'offList', req: 'reqList' };
const GS = { q: '', kind: '', limit: 50, data: {}, failed: [], at: 0, busy: null, token: '' };
const gsAdmin = () => S.user && S.user.role === 'admin';

// same text written differently must match: Arabic letter forms, Arabic digits, Latin accents, case
const gsNorm = s => normAr(String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, '')).replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x6f0);
const gsBoth = k => k ? [I18N.en[k], I18N.ar[k]].filter(Boolean).join(' ') : '';   // stage / status words are searchable in both languages
const gsDay = v => !v ? '' : /^\d{4}-\d{2}-\d{2}$/.test(v) ? fmtDay(v) : fmtD(v);

// every record becomes { kind, title, sub, chip, color, href, extra: [[label, text]] }
const GS_MAP = {
  project: o => ({ title: o.company, sub: [o.keyPerson, showPhone(o.phone), o.service].filter(Boolean).join(' · '), chip: t('st_' + o.stage), color: STAGE_COLOR[o.stage] || '#888', href: '#/project/' + o.id,
    extra: [['oEmail', o.email], ['oActivity', o.activity], ['oLocation', o.location], ['oNeeds', o.needs], ['oNotes', o.notes], ['oCommitH', o.commitWhat], ['vOwner', o.ownerName], ['', gsBoth('st_' + o.stage) + ' مشروع فرصة project']] }),
  file: x => ({ title: x.name, sub: [t('lib_' + x.type), x.ext, x.addedByName, gsDay(x.addedAt)].filter(Boolean).join(' · '), chip: x.status === 'approved' ? '' : t(x.status === 'pending' ? 'stPending' : 'stRejected'), color: x.status === 'approved' ? 'var(--g)' : '#d9822b', url: x.url, lib: x,
    extra: [['', [gsBoth('lib_' + x.type), gsBoth(x.status === 'pending' ? 'stPending' : x.status === 'rejected' ? 'stRejected' : ''), x.addedAt, 'ملف file'].join(' ')]] }),
  report: r => ({ title: r.client, sub: [r.ref, r.plant, r.equipType ? eqLabel(r) : '', r.createdByName, gsDay(r.date)].filter(Boolean).join(' · '), chip: t('stat_' + r.status), color: 'var(--g)', href: '#/report/' + r.id,
    extra: [['', [gsBoth('eq_' + r.equipType), r.equipOther, gsBoth('stat_' + r.status), r.date, 'تقرير report'].join(' ')]] }),
  offer: o => ({ title: o.preparedFor, sub: [o.ref, o.title, money(o.total) + ' ' + o.currency, o.createdByName, gsDay(o.date)].filter(Boolean).join(' · '), chip: t('of_' + o.status), color: offSc(o.status), href: '#/offer/' + o.id,
    extra: [['', [gsBoth('of_' + o.status), o.total, o.date, 'عرض سعر offer'].join(' ')]] }),
  req: r => ({ title: r.company, sub: [r.plant, r.work, r.createdByName].filter(Boolean).join(' · '), chip: t('rq_' + r.status), color: r.status === 'done' ? 'var(--g)' : '#d9822b',
    href: r.reportId ? '#/report/' + r.reportId : '#/report/new/' + encodeURIComponent(r.id), act: r.reportId ? '' : t('gsStart'),
    extra: [['oNotes', r.notes], ['', gsBoth('rq_' + r.status) + ' طلب request']] })
};

// one edit (two for long words) is forgiven, so a typo still finds the record
function gsClose(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j), before;
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], before[j - 2] + 1);
    }
    before = prev; prev = cur;
  }
  return prev[b.length] <= max;
}
const gsWords = s => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
function gsScore(rec, words, fuzzy) {   // every typed word must be found somewhere; title hits rank first
  let score = 0;
  for (const w of words) {
    const at = rec.nTitle.indexOf(w);
    if (at >= 0) score += at === 0 ? 100 : /[^\p{L}\p{N}]/u.test(rec.nTitle[at - 1]) ? 80 : 60;
    else if (rec.nSub.includes(w)) score += 30;
    else if (rec.nAll.includes(w)) score += 15;
    else if (fuzzy && w.length >= 4 && !/^\d+$/.test(w) && rec.words.some(x => gsClose(w, x, w.length >= 8 ? 2 : 1))) score += 5;
    else return 0;
  }
  return score;
}
const GS_IDX = {};   // cards hold translated labels, so they are rebuilt when the list or the language changes
function gsCards(k) {
  const raw = GS.data[k]; if (!raw) return [];
  const c = GS_IDX[k];
  if (!c || c.raw !== raw || c.lang !== lang) GS_IDX[k] = { raw, lang, list: gsIndex(k, raw) };
  return GS_IDX[k].list;
}
function gsFind() {
  const words = gsNorm(GS.q).split(/\s+/).filter(Boolean); if (!words.length) return null;
  const all = GS_KINDS.flatMap(gsCards);
  const run = fuzzy => all.map(r => ({ r, s: gsScore(r, words, fuzzy) })).filter(x => x.s).sort((a, b) => b.s - a.s).map(x => x.r);   // ties keep the server order (newest first)
  const exact = run(false);
  return { words, list: exact.length ? exact : run(true) };   // typo matching only when nothing matches as typed
}
function gsIndex(kind, items) {
  return items.map(x => {
    const r = Object.assign({ kind }, GS_MAP[kind](x));
    r.nTitle = gsNorm(r.title); r.nSub = gsNorm(r.sub + ' ' + r.chip); r.nAll = gsNorm(r.extra.map(e => e[1] || '').join(' '));
    r.words = gsWords(r.nTitle + ' ' + r.nSub + ' ' + r.nAll);
    return r;
  });
}
function gsLoad() {
  if (GS.token !== S.token) Object.assign(GS, { data: {}, at: 0, busy: null, failed: [], token: S.token });
  if (GS.busy || Date.now() - GS.at < 60000) return GS.busy;
  const token = S.token;
  GS.failed = [];
  const job = Promise.all(GS_KINDS.map(async k => {
    let r; try { r = await api(GS_API[k]); } catch (e) { r = { ok: false }; }
    if (GS.token !== token) return;
    if (r.ok) GS.data[k] = r.items; else if (r.error === 'auth') return logout(); else GS.failed.push(k);
    gsPaint();   // show each source as soon as it arrives
  })).then(() => { if (GS.busy !== job) return; GS.busy = null; GS.at = Date.now(); gsPaint(); });
  return (GS.busy = job);
}

// wrap the typed words in <mark>, keeping the original spelling on screen
function gsMark(text, words) {
  const s = String(text ?? ''); let n = ''; const map = [];
  for (let i = 0; i < s.length; i++) for (const c of gsNorm(s[i])) { n += c; map.push(i); }
  const on = new Array(s.length).fill(false);
  words.forEach(w => { for (let p = n.indexOf(w); p >= 0; p = n.indexOf(w, p + w.length)) for (let i = map[p]; i <= map[p + w.length - 1]; i++) on[i] = true; });
  let out = '';
  for (let i = 0, j; i < s.length; i = j) { for (j = i + 1; j < s.length && on[j] === on[i]; j++); const part = esc(s.slice(i, j)); out += on[i] ? `<mark>${part}</mark>` : part; }
  return out;
}
// when the hit is in a field that is not on the card (notes, needs…), show that bit
function gsWhy(r, words) {
  const hidden = words.filter(w => !r.nTitle.includes(w) && !r.nSub.includes(w)); if (!hidden.length) return '';
  const f = r.extra.find(([label, v]) => label && v && hidden.some(w => gsNorm(v).includes(w))); if (!f) return '';
  const v = String(f[1]).replace(/\s+/g, ' '), at = Math.max(0, gsNorm(v).indexOf(hidden.find(w => gsNorm(v).includes(w))) - 30);
  return `<small class="gswhy">${t(f[0])}: ${at ? '…' : ''}${gsMark(v.slice(at, at + 90), words)}${v.length > at + 90 ? '…' : ''}</small>`;
}
const GS_ICON = { project: 'companies', file: 'file', report: 'technical', offer: 'reports', req: 'documents' };
function gsRow(r, words) {
  const href = r.url ? `href="${esc(r.url)}" target="_blank" rel="noopener"` : `href="${esc(r.href)}"`;
  return `<div class="gsrow" style="--sc:${r.color}"><a class="gshit" ${href}><i>${lico(GS_ICON[r.kind])}</i><span><b><bdi>${gsMark(r.title, words)}</bdi></b><small>${gsMark(r.sub, words)}</small>${gsWhy(r, words)}</span>
    ${r.chip || r.act ? `<em class="chip st">${esc(r.act || r.chip)}</em>` : ''}</a>${r.lib ? `<button type="button" class="icon-btn gsin" data-lib="${esc(r.lib.id)}" aria-label="${t('gsIn')}" title="${t('gsIn')}">${lico('documents')}</button>` : ''}</div>`;
}
function gsPaint() {
  const box = $('#gsOut'); if (!box) return;
  const found = gsFind();
  $('#gs').parentNode.classList.toggle('gs-on', !!found);   // while searching, results replace the page below the bar
  $('#gsX').hidden = !GS.q;
  if (!found) { box.innerHTML = ''; return; }
  const by = Object.fromEntries(GS_KINDS.map(k => [k, found.list.filter(r => r.kind === k)]));
  if (GS.kind && !by[GS.kind].length && !GS.busy) GS.kind = '';
  const chip = (k, label, n) => `<button type="button" class="ochip ${GS.kind === k ? 'on' : ''}" data-k="${k}" ${k && !n ? 'disabled' : ''}><b>${n}</b>${label}</button>`;
  const groups = (GS.kind ? [GS.kind] : GS_KINDS).filter(k => by[k].length).map(k => {
    const max = GS.kind ? GS.limit : 5;
    return `<h4>${t('gs_' + k)}</h4>${by[k].slice(0, max).map(r => gsRow(r, found.words)).join('')}${by[k].length > max ? `<button type="button" class="btn ghost sm gsmore" data-more="${k}">${t('gsMore')} (${by[k].length})</button>` : ''}`;
  }).join('');
  box.innerHTML = `<div class="osum">${chip('', t('all'), found.list.length)}${GS_KINDS.map(k => chip(k, t('gs_' + k), by[k].length)).join('')}</div>
    ${GS.failed.length ? `<p class="hint warnline">${t('gsFail')}: ${GS.failed.map(k => t('gs_' + k)).join('، ')} <button type="button" class="lnk" id="gsRe">${t('gsRetry')}</button></p>` : ''}
    ${groups}${GS.busy ? '<div class="ldots" role="status"><i></i><i></i><i></i><i></i></div>' : found.list.length ? '' : `<div class="empty card">${t('gsNone')}</div>`}`;
  box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { GS.kind = b.dataset.k; GS.limit = 50; gsPaint(); });
  box.querySelectorAll('[data-more]').forEach(b => b.onclick = () => { if (GS.kind) GS.limit += 50; else GS.kind = b.dataset.more; gsPaint(); });
  if ($('#gsRe')) $('#gsRe').onclick = () => { GS.at = 0; gsLoad(); gsPaint(); };
  box.querySelectorAll('[data-lib]').forEach(b => b.onclick = () => {
    const x = (GS.data.file || []).find(i => i.id === b.dataset.lib); if (!x) return;
    LIB.q = x.name; LIB.want = x.status === 'approved' ? 'approved' : 'pending'; GS.q = '';
    location.hash = '#/library/' + x.type;
  });
}
function gsBar() {
  if (!gsAdmin()) return '';
  return `<div class="gs" id="gs"><div class="gsbox"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
    <input id="gsQ" type="search" enterkeyhint="search" autocomplete="off" aria-label="${t('gsPh')}" placeholder="${t('gsPh')}" value="${esc(GS.q)}"><button type="button" id="gsX" aria-label="×" hidden>×</button></div>
    <p class="hint">${t('gsHint')}</p><div id="gsOut"></div></div>`;
}
function gsBind() {
  const q = $('#gsQ'); if (!q) return;
  GS.at = 0;   // the page was just opened: fetch fresh lists on first use
  q.onfocus = () => { gsLoad(); };
  q.oninput = () => { GS.q = q.value; GS.kind = ''; gsLoad(); gsPaint(); };
  $('#gsX').onclick = () => { GS.q = q.value = ''; gsPaint(); q.focus(); };
  $('#gs').onkeydown = e => {
    const hits = [q, ...document.querySelectorAll('#gsOut .gshit')], i = hits.indexOf(document.activeElement);
    if (e.key === 'Escape') { GS.q = q.value = ''; gsPaint(); q.focus(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { if (i < 0) return; e.preventDefault(); hits[Math.max(0, Math.min(hits.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))].focus(); }
    else if (e.key === 'Enter' && e.target === q && hits[1]) { e.preventDefault(); hits[1].click(); }
  };
  if (GS.q) { gsLoad(); gsPaint(); }   // came back with Back: keep the search on screen
}
document.addEventListener('keydown', e => {   // "/" jumps to the search bar
  if (e.key !== '/' || e.target.matches('input,textarea,select') || !$('#gsQ') || $('#modalHost').innerHTML) return;
  e.preventDefault(); $('#gsQ').focus();
});

/* ===== nav.js ===== */
// bottom nav (Home / My Hub / Messages): sliding pill follows the active tab; hidden on the login screen and while typing
let navK = null;
function navPaint(path) {
  const n = $('#bnav'), on = !!S.user; n.hidden = !on; document.body.classList.toggle('nav', on); if (!on) return;
  const k = path === '/' ? 0 : /^\/(hub|report|offer)/.test(path) ? 1 : path.startsWith('/messages') ? 2 : -1;
  n.dataset.k = k; if (k >= 0) n.style.setProperty('--k', k);
  n.querySelectorAll('a').forEach((a, i) => { a.classList.toggle('on', i === k); a.classList.toggle('bump', i === k && navK !== k); });
  n.querySelectorAll('[data-t]').forEach(s => s.textContent = t(s.dataset.t));
  navK = k;
}
document.addEventListener('focusin', e => { if (e.target.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]),textarea')) document.body.classList.add('kb'); });
document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement || !document.activeElement.matches('input,textarea')) document.body.classList.remove('kb'); }, 50));

/* ================= app.js ================= */
const $ = s => document.querySelector(s), H = document.documentElement;
let lang = localStorage.getItem('sss_lang') || 'en', theme = localStorage.getItem('sss_theme') || 'dark';
let notifs = [], poll, msgSig = null;
const t = k => I18N[lang][k] || k;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function applyPrefs() {
  H.lang = lang; H.dir = lang === 'ar' ? 'rtl' : 'ltr'; H.dataset.theme = theme;
  $('#langTxt').textContent = lang === 'ar' ? 'EN' : 'ع';
  $('#theme').setAttribute('aria-checked', theme === 'dark');
  localStorage.setItem('sss_lang', lang); localStorage.setItem('sss_theme', theme);
}
const AUTH = { mode: 'login', role: 'technical', un: '', ph: '', pw: '' };
$('#lang').onclick = () => {
  if ($('#un') && $('#go')) Object.assign(AUTH, { un: $('#un').value, ph: $('#ph').value, pw: $('#pw').value, role: $('#rl').dataset.v });
  lang = lang === 'ar' ? 'en' : 'ar'; applyPrefs(); render(); renderNotifs();
};
$('#theme').onclick = () => { theme = theme === 'dark' ? 'light' : 'dark'; applyPrefs(); };
$('#back').onclick = () => (history.length > 1 ? history.back() : (location.hash = '#/'));

// ---------- popups (blur + elevation) ----------
function openOverlay(onClose) { const o = $('#overlay'); o.hidden = false; o.onclick = onClose; }
function closeAll() {
  closeDd(); const d = $('#drawer');
  if (!d.hidden && !d.classList.contains('out')) { d.classList.add('out'); drawerT = setTimeout(() => { d.hidden = true; d.classList.remove('out'); }, 280); }
  document.body.classList.remove('dopen'); $('#menuBtn').classList.remove('on'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  $('#overlay').hidden = true; $('#notifPanel').hidden = true; $('#modalHost').innerHTML = ''; }
// inline busy: hide an action row and show green dots in its place; returns a function that restores it
function busyRow(row) {
  const d = document.createElement('div'); d.className = 'ldots'; d.setAttribute('role', 'status'); d.innerHTML = '<i></i><i></i><i></i><i></i>';
  row.hidden = true; row.after(d);
  return () => { d.remove(); row.hidden = false; row.querySelectorAll('button').forEach(x => x.disabled = false); };
}
function modal(icon, title, body) {
  $('#modalHost').innerHTML = `<div class="pop"><div class="ic">${icon}</div><h3>${esc(title)}</h3><p style="color:var(--mut);margin:8px 0 0">${esc(body)}</p><button class="btn" id="mOk">${t('ok')}</button></div>`;
  openOverlay(closeAll); $('#mOk').onclick = closeAll;
}
// full-screen loading overlay: blurred backdrop + spinner only (no card/container)
function loading(on) {
  let l = $('#loader');
  if (!on) return l && l.remove();
  if (l) return;
  l = document.createElement('div'); l.id = 'loader'; l.setAttribute('role', 'status'); l.setAttribute('aria-live', 'polite');
  l.innerHTML = '<i class="spin"></i>'; document.body.appendChild(l);
}
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';

// ---------- router (hash based => device Back goes to previous page) ----------
const routes = { '/call': callPage, '/p': pubPage, '/project': projectPage, '/': home, '/hub': hub, '/account': accountPage, '/library': libraryPage, '/messages': messagesPage, '/report': reportPage, '/offer': offerPage, '/log': logPage };
function render() {
  closeAll();
  const path = location.hash.slice(1) || '/';
  document.body.classList.toggle('inner', path !== '/');
  const pub = path.startsWith('/p/'); document.body.classList.toggle('pubmode', pub && !S.user);
  if (path !== '/' && !pub && !S.user) return (location.hash = '#/');
  refreshAvatarBtn(); navPaint(path);
  const key = pub ? '/p' : path.startsWith('/call/') ? '/call' : path.startsWith('/library') ? '/library' : path.startsWith('/report') ? '/report' : path.startsWith('/offer') ? '/offer' : path.startsWith('/project') ? '/project' : path;   // /library/<section> shares one page
  $('#view').innerHTML = `<div class="page">${(routes[key] || home)()}</div>`;
  bindPage(path); if (path === '/account') accountBind(); if (path === '/messages') messagesBind(); if (key === '/library') libraryBind(); if (path === '/hub' && isSalesUser()) salesBind(); if (path === '/hub' && isTech()) techBind(); if (key === '/report') reportBind(); if (path === '/hub' && isFin()) finBind(); if (key === '/offer') offerBind(); if (key === '/project') projectBind(); if (key === '/p') pubBind(); if (key === '/call') callBind();
  authSync(); if (path === '/log') logBind();
  bindEyes();
}
window.addEventListener('hashchange', render);

function home() {
  if (S.user) return `<div class="nbar"><button id="bell" class="nbell" aria-label="${t('notif')}"><svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4"/></svg><span>${t('nbNotif')}</span><b id="badge" ${unreadN ? '' : 'hidden'}>${unreadN}</b></button><button id="vbtn" class="nbell" aria-label="${t('vTitle')}">${VIC.cal}<span>${t('nbVisits')}</span><b id="vbadge" class="vb" ${VIS.items.length ? '' : 'hidden'}>${VIS.items.length}</b></button><a id="mbtn" class="nbell ${unreadMsgN ? 'new' : ''}" href="#/messages" aria-label="${t('messages')}"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg><span>${t('nbMsgs')}</span><b id="mbadge" class="mb" ${unreadMsgN ? '' : 'hidden'}>${unreadMsgN}</b></a></div><div class="card hello"><div><h1>${t('hi')}, ${esc(S.user.name)}</h1><span class="role">${t(S.user.role)}</span></div>
    <div style="display:flex;gap:8px"><a class="btn sm" href="#/hub" style="text-decoration:none">${t('hub')}</a><button class="btn sm no" id="out">${t('logout')}</button></div></div><div id="homeWork"></div>`;
  const reg = AUTH.mode === 'reg';
  return `<div class="authwrap"><div class="card auth"><h1 id="aT">${t(reg ? 'create' : 'welcome')}</h1><p class="sub" id="aS">${t(reg ? 'subCreate' : 'subLogin')}</p>
  <div class="tabs"><button class="${reg ? '' : 'on'}" data-m="login">${t('login')}</button><button class="${reg ? 'on' : ''}" data-m="reg">${t('create')}</button></div>
  ${field('un', 'user', t(reg ? 'username' : 'unLbl'), `placeholder="${t(reg ? 'username' : 'unPh')}" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="40" value="${esc(AUTH.un)}"`)}
  <div class="hint" id="unHint" ${reg ? '' : 'hidden'}>${t('unRule')}</div>
  <div id="regOnly" ${reg ? '' : 'hidden'}>${field('ph', 'phone', t('phone'), `inputmode="tel" autocomplete="tel" maxlength="11" value="${esc(AUTH.ph)}"`)}
  <label>${t('role')}</label>${ddHTML('rl', ['technical', 'sales', 'financial', 'admin'].map(r => ({ v: r, l: t(r) })), AUTH.role)}</div>
  ${field('pw', 'lock', t('pass'), `type="password" autocomplete="${reg ? 'new-password' : 'current-password'}" value="${esc(AUTH.pw)}"`, true)}
  <div class="err" id="er"></div><button class="btn" id="go">${t(reg ? 'submit' : 'signin')}</button></div>${installBtn()}</div>`;
}
// ---------- install app (PWA) ----------
let INSTALL_EVT = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL_EVT = e; });
addEventListener('appinstalled', () => { INSTALL_EVT = null; const b = $('#inst'); if (b) b.remove(); });
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
function installBtn() {
  if (isStandalone()) return '';
  return `<button class="inst" id="inst"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg><span>${t('install')}</span></button>`;
}
async function doInstall() {
  if (INSTALL_EVT) { INSTALL_EVT.prompt(); const c = await INSTALL_EVT.userChoice; INSTALL_EVT = null; if (c.outcome === 'accepted' && $('#inst')) $('#inst').remove(); return; }
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  modal('<svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>', t('instT'), t(ios ? 'instIos' : 'instOther'));
}
function hub() { return isSalesUser() ? salesPage(false) : isTech() ? techPage() : isFin() ? finPage() : `<div class="card"><h1>${t('hub')}</h1><p class="soon">${t('soon')}</p></div>`; }

function bindPage(path) {
  if (path === '/' && S.user) { $('#out').onclick = logout; $('#bell').onclick = openNotifs; $('#vbtn').onclick = openVisits; visitsCount(); homeWork(); calOnboard(); pushOnboard(); }
  if (path === '/' && !S.user) {
    if ($('#inst')) $('#inst').onclick = doInstall;
    ddBind('rl', ['technical', 'sales', 'financial', 'admin'].map(r => ({ v: r, l: t(r) })), v => AUTH.role = v);
    const nameRe = () => AUTH.mode === 'reg' ? /[^A-Za-z _-]/g : /[^A-Za-z0-9 _+-]/g;
    $('#un').addEventListener('input', e => { const v = e.target.value.replace(nameRe(), ''); if (v !== e.target.value) { e.target.value = v; e.target.classList.remove('shake'); void e.target.offsetWidth; e.target.classList.add('shake'); } });
    document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => {
      AUTH.mode = b.dataset.m; const reg = AUTH.mode === 'reg';
      document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
      $('#regOnly').hidden = $('#unHint').hidden = !reg; $('#go').textContent = t(reg ? 'submit' : 'signin');
      $('#un').placeholder = t(reg ? 'username' : 'unPh'); document.querySelector('label[for="un"]').textContent = t(reg ? 'username' : 'unLbl'); $('#un').value = $('#un').value.replace(nameRe(), '');
      $('#pw').autocomplete = reg ? 'new-password' : 'current-password';
      $('#aT').textContent = t(reg ? 'create' : 'welcome'); $('#aS').textContent = t(reg ? 'subCreate' : 'subLogin'); $('#er').textContent = '';
    });
    $('#go').onclick = async () => {
      const reg = AUTH.mode === 'reg', un = $('#un').value.trim().replace(/\s+/g, ' '), phone = $('#ph').value.trim(), pw = $('#pw').value;
      if (!un || !pw || (reg && !phone)) return ($('#er').textContent = t('req'));
      if (reg && !NAME_RE.test(un)) return ($('#er').textContent = t('badName'));
      if (reg && !PHONE_RE.test(phone)) return ($('#er').textContent = t('badPhone'));
      $('#go').disabled = true; $('#er').textContent = '';
      loading(true);
      let r;
      try {
        const passHash = await pwHash(pw);
        r = await api(reg ? 'register' : 'login', reg ? { name: un, phone, passHash, role: $('#rl').dataset.v } : { ident: un, passHash });
      } finally { loading(false); }
      if ($('#go')) $('#go').disabled = false;
      if (!r.ok) return ($('#er').textContent = t(r.error) || r.error);
      if (reg) { modal(CHECK, t('sentT'), t('sentB')); $('#pw').value = AUTH.pw = ''; }
      else { Object.assign(AUTH, { un: '', ph: '', pw: '' }); setSession(r.token, r.user); start(); render(); }
    };
    [$('#un'), $('#ph'), $('#pw')].forEach(i => i.addEventListener('keydown', e => e.key === 'Enter' && $('#go').click()));
  }
}
function logout() { Object.assign(GS, { q: '', kind: '', data: {}, at: 0, busy: null, token: '' }); UPS.length = 0; upStore('clear'); closeAll(); setSession(null); clearInterval(poll); notifs = []; msgSig = null; setBadge(0); location.hash = '#/'; render(); }

// ---------- notifications ----------
async function loadNotifs() {
  if (!S.user) return;
  const r = await api('notifications'); if (!r.ok) return r.error === 'auth' && logout();
  notifs = r.items; const n = notifs.filter(x => !x.read).length;
  const sig = notifs.filter(x => x.type === 'message').map(x => x.id).join();   // new message arrived while Messaging Center is open => refresh it
  if (msgSig !== null && sig !== msgSig && location.hash === '#/messages') msgLoad();
  msgSig = sig;
  setBadge(n); setMsgBadge(typeof r.unreadMsgs === 'number' ? r.unreadMsgs : notifs.filter(x => x.type === 'message' && !x.read).length); if (!$('#notifPanel').hidden) renderNotifs();
}
function renderNotifs() {
  const p = $('#notifPanel'); if (p.hidden) return;
  p.innerHTML = `<h3>${t('notif')}</h3>` + (notifs.length ? notifs.map(n => {
    let hot = false; const reg = n.type === 'registration', msg = n.type === 'message', lib = n.type === 'library', res = n.type === 'libres', rp = n.type === 'report', of = n.type === 'offer', adm = S.user.role === 'admin';
    let title = esc(n.title), body = esc(n.body), go = msg ? '#/messages' : '', act = '';
    if (reg) title = t('newReq');
    if (rp) { title = t('newRep'); body = esc(n.title) + ' — ' + esc(n.body); go = '#/report/' + n.refId; }
    if (msg) title = t('newMsgFrom') + ' ' + esc(n.title);
    if (of) { title = t('newOffer'); body = esc(n.title) + ' — ' + esc(n.body); go = '#/offer/' + n.refId; }
    if (n.type === 'offres') { title = t(n.body === 'approved' ? 'offerApproved' : 'offerRejected'); body = esc(n.title); go = '#/offer/' + n.refId; }
    if (n.type === 'repedit') { title = t('repEdited'); body = esc(n.title) + ' — ' + esc(n.body); go = '#/report/' + n.refId; }
    if (n.type === 'oppprog') { const [st, act, when, by] = String(n.body).split('|'), k = { created: 1, details: 2, visit: 3, moved: 3 }[st] || 1;
      title = t('pg_' + st) + ' · ' + esc(n.title); body = [act && esc(act), when && '📅 ' + esc(when), by && esc(by)].filter(Boolean).join(' · ') + `<span class="pgbar">${['pgS1', 'pgS2', 'pgS3'].map((x, i) => `<i class="${i < k ? 'on' : ''}">${t(x)}</i>`).join('')}</span>`; go = '#/hub'; }
    if (n.type === 'visitrep') { title = t('visitRep'); body = esc(n.title) + ' · 📅 ' + esc(n.body); go = '#/report/' + n.refId; }
    if (n.type === 'remind') { let c = {}; try { c = JSON.parse(n.body); } catch (e) {}
      hot = true; title = `<span class="rflag">⚑</span> ${dayDiff(c.date) <= 0 ? t('remToday') : t('remT')}: ${esc(c.kind === 'visit' ? t('remVisit') : c.what)} — ${esc(c.company || n.title)}`;
      body = [c.time && fmtTime(c.time), c.person && esc(c.person), c.phone && esc(showPhone(c.phone))].filter(Boolean).join(' · '); act = `<div class="act">${contactBtns(c)}</div>`; }
    if (n.type === 'trout') { title = t('trOutReady'); body = esc(n.title) + ' — ' + esc(n.body); go = '#/report/' + n.refId; }
    if (n.type === 'offout') { title = t('outReady'); body = esc(n.title); go = '#/offer/' + n.refId; }
    if (n.type === 'reqrep') { title = t('newReqRep'); body = esc(n.title) + ' — ' + esc(n.body); go = '#/hub'; }
    if (n.type === 'reqdone') { title = t('reqDone'); body = esc(n.title) + ' — ' + esc(n.body); go = '#/report/' + n.refId; }
    if (lib) { const [by, ty] = String(n.body).split('|'); title = t('newLib'); body = esc(n.title) + ' — ' + esc(by) + ' (' + t('lib_' + ty) + ')'; go = '#/library/' + ty; }
    if (res) { const [st, ty] = String(n.body).split('|'); title = t(st === 'approved' ? 'libApproved' : 'libRejected'); body = esc(n.title); go = '#/library/' + ty; }
    const kind = lib ? 'data-l="1"' : of ? 'data-o="1"' : '';
    if ((reg || lib || of) && adm) act = n.status === 'pending' ? `<div class="act"><button class="btn sm" data-d="1" data-p="${esc(n.refId)}" ${kind}>${t('approve')}</button><button class="btn sm no" data-d="0" data-p="${esc(n.refId)}" ${kind}>${t('reject')}</button></div>` : `<div class="act"><span>${t(n.status)}</span></div>`;
    return `<div class="nitem ${n.read ? '' : 'unread'} ${hot ? 'hot' : ''} ${go ? 'go' : ''}" data-id="${n.id}" ${go ? `data-go="${go}"` : ''}><b>${title}</b>${body}<br><span>${new Date(n.createdAt).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-GB')}</span>${act}</div>`;
  }).join('') : `<div class="empty">${t('none')}</div>`);
  p.querySelectorAll('.cbtn').forEach(a => a.addEventListener('click', e => e.stopPropagation()));
  p.querySelectorAll('[data-go]').forEach(el => el.onclick = () => { const g = el.dataset.go; if (location.hash === g) render(); else location.hash = g; });
  p.querySelectorAll('[data-d]').forEach(b => b.onclick = async e => {
    e.stopPropagation(); b.parentNode.querySelectorAll('button').forEach(x => x.disabled = true); const done = busyRow(b.parentNode);
    const ap = b.dataset.d === '1', r = await (b.dataset.l ? api('libDecide', { id: b.dataset.p, approve: ap }) : b.dataset.o ? api('offDecide', { id: b.dataset.p, approve: ap }) : api('decideUser', { phone: b.dataset.p, approve: ap }));
    if (!r.ok) { done(); return modal(WARN, t('notif'), t(r.error) || r.error); }
    await loadNotifs(); if (b.dataset.l && libraryOpen()) libLoad();
  });
}
// bell lives on the home page (above the hello card); the panel opens right under it
let unreadN = 0;
let unreadMsgN = 0;
function setMsgBadge(n) {   // unread messages: home Messages pill + bottom nav
  const was = unreadMsgN; unreadMsgN = n;
  [$('#mbadge'), $('#bmsg')].forEach(b => { if (b) { b.hidden = !n; b.textContent = n > 99 ? '99+' : n; } });
  const p = $('#mbtn'); if (p) { p.classList.toggle('new', !!n); if (n > was) { p.classList.remove('pulse'); void p.offsetWidth; p.classList.add('pulse'); } }
}
function setBadge(n) { unreadN = n; const b = $('#badge'); if (b) { b.hidden = !n; b.textContent = n; } }
async function openNotifs() {
  const p = $('#notifPanel'), bell = $('#bell'); if (!p.hidden) return closeAll();
  const r = bell ? bell.getBoundingClientRect() : { bottom: 70, left: innerWidth };
  p.style.top = Math.round(r.bottom + 8) + 'px';
  if (r.left + r.width / 2 > innerWidth / 2) { p.style.right = '12px'; p.style.left = 'auto'; } else { p.style.left = '12px'; p.style.right = 'auto'; }
  p.hidden = false; openOverlay(closeAll); renderNotifs(); loadNotifs();   // show what we have, refresh right away
  const ids = notifs.filter(x => !x.read).map(x => x.id);
  if (ids.length) { await api('markRead', { ids }); notifs.forEach(x => x.read = true); setBadge(0); }
}
function start() { authSync(); if (S.user) { pushResync(); loadNotifs(); clearInterval(poll); poll = setInterval(loadNotifs, 30000); } }

initDrawer(); applyPrefs(); start(); render();
// intro: opens dark, flips the whole app to light for 1s, then back to dark — shows that a light mode exists.
// Visual only (nothing saved); tapping the theme toggle during the intro cancels it.
// Starts only after the page has fully loaded AND is visible on screen (slow phones / app splash screen otherwise hide it).
function themeIntro() {
  if (theme !== 'dark') return;
  const H = document.documentElement, T = [];
  const stop = () => { T.forEach(clearTimeout); H.classList.remove('th-anim'); if (H.dataset.theme !== theme) H.dataset.theme = theme; };
  H.classList.add('th-anim');
  T.push(setTimeout(() => { H.dataset.theme = 'light'; }, 700));
  T.push(setTimeout(() => { H.dataset.theme = theme; }, 1700));   // light for 1s
  T.push(setTimeout(stop, 2400));
  $('#theme').addEventListener('click', () => { T.forEach(clearTimeout); H.classList.remove('th-anim'); }, { once: true });
}
(function waitIntro() {
  const go = () => document.visibilityState === 'visible' ? requestAnimationFrame(() => requestAnimationFrame(themeIntro))
    : document.addEventListener('visibilitychange', function v() { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', v); themeIntro(); } });
  if (document.readyState === 'complete') go(); else addEventListener('load', go, { once: true });
})();
if (!S.user) api('ping');   // wakes the Apps Script container while the user types (avoids cold-start delay on login)
