import { useState, useEffect, useMemo } from 'react';

const DEFAULT_SENTENCES = [

  // [1~50] 아이디어·일정·연락·진심·일상 반응
  { id: 1, situation: '아이디어 / 해결책', ko: '해결책 좀 빨리 마련해야 해.', native: 'We gotta come up with something fast.', keywords: ['come', 'up', 'with'] },
  { id: 2, situation: '준비 / 정리', ko: '내일 발표 자료 좀 만들어 줄 수 있어?', native: 'Can you put together a presentation for tomorrow?', keywords: ['put', 'together'] },
  { id: 3, situation: '일정 조율', ko: '내일 시간 괜찮아?', native: 'Does tomorrow work for you?', keywords: ['work', 'tomorrow'] },
  { id: 4, situation: '진행 공유', ko: '어떻게 돌아가는지 계속 알려줄게.', native: "I'll keep you posted.", keywords: ['keep', 'posted'] },
  { id: 5, situation: '일정 변경', ko: '회의 시간 좀 앞당길 수 있어?', native: 'Can you move up the meeting?', keywords: ['move', 'up'] },
  { id: 6, situation: '이어가기 / 눈치', ko: '그건 내일 이어서 계속하자.', native: "Let's pick this up tomorrow.", keywords: ['pick', 'up'] },
  { id: 7, situation: '연락 부탁', ko: '편하실 때 편하게 말씀해 주세요.', native: 'Please let me know at your earliest convenience.', keywords: ['let', 'know'] },
  { id: 8, situation: '마감 기한', ko: '늦어도 금요일까지는 알려줘.', native: 'Please let me know by Friday at the latest.', keywords: ['latest'] },
  { id: 9, situation: '해결 모색', ko: '어떻게든 방법을 찾아볼게.', native: "We'll figure something out.", keywords: ['figure', 'out'] },
  { id: 10, situation: '대략적 추산', ko: '어림잡아 어느 정도인지 말해줘.', native: 'Give me a ballpark figure.', keywords: ['ballpark', 'figure'] },
  { id: 11, situation: '난처함 / 막힘', ko: '차에 갇혀서 꼼짝 못 하고 있어.', native: "I'm stuck in traffic.", keywords: ['stuck'] },
  { id: 12, situation: '진심 표현', ko: '고맙다고 꼭 말해주고 싶어.', native: 'I want to say thank you.', keywords: ['want', 'say'] },
  { id: 13, situation: '진심 강조', ko: '너 진짜 최고야, 진심이야.', native: "You're the best. I mean it.", keywords: ['mean', 'it'] },
  { id: 14, situation: '가벼운 만남', ko: '언제 간단히 점심이나 같이 먹자.', native: "Let's grab lunch sometime.", keywords: ['grab'] },
  { id: 15, situation: '함께한 시간', ko: '오늘 같이 있어서 정말 즐거웠어.', native: 'I enjoyed your company.', keywords: ['company'] },
  { id: 16, situation: '근무 중', ko: '나 아직 회사야, 퇴근 못 했어.', native: "I'm still at work.", keywords: ['still', 'work'] },
  { id: 17, situation: '통화 확인', ko: '지금 통화 괜찮아?', native: 'Is this a good time?', keywords: ['good', 'time'] },
  { id: 18, situation: '바쁨 배려', ko: '지금 혹시 바쁜 때 전화했어?', native: 'Did I catch you at a bad time?', keywords: ['bad', 'time'] },
  { id: 19, situation: '늦은 연락', ko: '너무 늦게 전화해서 미안해.', native: 'Sorry to call so late.', keywords: ['call', 'late'] },
  { id: 20, situation: '이른 연락', ko: '너무 일찍 연락해서 죄송해요.', native: 'Sorry to call so early.', keywords: ['call', 'early'] },
  { id: 21, situation: '전화 응대', ko: '실례지만 누구신지 여쭤봐도 될까요?', native: "May I ask who's calling?", keywords: ['who', 'calling'] },
  { id: 22, situation: '용건 확인', ko: '어떤 건으로 연락하셨는지 여쭤봐도 될까요?', native: 'May I ask what this is regarding?', keywords: ['regarding'] },
  { id: 23, situation: '반가운 응대', ko: '어쩐 일이세요, 뭘 도와드릴까요?', native: 'To what do I owe this pleasure?', keywords: ['pleasure'] },
  { id: 24, situation: '현재 바쁨', ko: '지금은 좀 정신이 없어서 나중에 얘기하자.', native: "I'm tied up at the moment.", keywords: ['tied', 'up', 'moment'] },
  { id: 25, situation: '회신 시점', ko: '언제쯤 연락 주실 수 있을까요?', native: 'When can I expect to hear from you?', keywords: ['expect', 'hear'] },
  { id: 26, situation: '연락 유지', ko: '다음 주 금요일까지 연락드릴게요.', native: 'We will be in touch by next Friday.', keywords: ['in', 'touch'] },
  { id: 27, situation: '긴급 요청', ko: '가능한 빨리 알려주세요.', native: 'Please let me know ASAP.', keywords: ['asap'] },
  { id: 28, situation: '부담 줄이기', ko: '필요한 게 있으면 주저 말고 말해줘.', native: "Don't hesitate to call me.", keywords: ['hesitate'] },
  { id: 29, situation: '편한 질문', ko: '궁금한 거 있으면 편하게 물어봐.', native: 'Feel free to ask me any questions.', keywords: ['feel', 'free'] },
  { id: 30, situation: '대화 마무리', ko: '오늘 얘기 나눠서 좋았어.', native: 'It was nice talking to you.', keywords: ['nice', 'talking'] },
  { id: 31, situation: '최고 칭찬', ko: '진짜 네가 최고야, 고마워.', native: "You're the best.", keywords: ['best'] },
  { id: 32, situation: '근황 토크', ko: '조만간 만나서 밀린 얘기 하자.', native: "Let's catch up sometime.", keywords: ['catch', 'up'] },
  { id: 33, situation: '함께 모임', ko: '언제 한번 모여서 한잔하자.', native: "Let's get together for a drink sometime.", keywords: ['get', 'together'] },
  { id: 34, situation: '도전적 느낌', ko: '쉽진 않지만 해볼 만하다고 봐.', native: 'I find it challenging.', keywords: ['challenging'] },
  { id: 35, situation: '해볼 만함', ko: '충분히 해낼 만하다고 생각해.', native: 'I find it doable.', keywords: ['doable'] },
  { id: 36, situation: '조금이라도', ko: '혹시 뭐라도 필요한 거 있어?', native: 'If you need anything at all, tell me.', keywords: ['at', 'all'] },
  { id: 37, situation: '한창 진행 중', ko: '나 지금 뭐 좀 하느라 한창이야.', native: "I'm in the middle of something.", keywords: ['middle', 'something'] },
  { id: 38, situation: '의도치 않은 실수', ko: '일부러 늦으려던 건 아니었어.', native: "I didn't mean to be late.", keywords: ['mean', 'late'] },
  { id: 39, situation: '진행 상황', ko: '그 일 어떻게 진행됐어?', native: 'How did it go?', keywords: ['how', 'go'] },
  { id: 40, situation: '여유 있음', ko: '급한 거 아니니까 이따 해도 돼.', native: 'It can wait.', keywords: ['wait'] },
  { id: 41, situation: '내용 점검', ko: '오늘 짚고 넘어갈 게 꽤 많아.', native: 'We have a lot to go over today.', keywords: ['go', 'over'] },
  { id: 42, situation: '공감 / 위로', ko: '그런 일을 겪었다니 정말 안타깝다.', native: "I'm sorry you had to go through that.", keywords: ['go', 'through'] },
  { id: 43, situation: '선택 결정', ko: '나는 파스타로 할게.', native: "I'll go with pasta.", keywords: ['go', 'with'] },
  { id: 44, situation: '챙겨주기 / 휴식', ko: '너 주려고 뭐 좀 사 왔어.', native: 'I got you something.', keywords: ['got', 'something'] },
  { id: 45, situation: '회복 기원', ko: '얼른 컨디션 회복하길 바랄게.', native: 'I hope you get better soon.', keywords: ['get', 'better'] },
  { id: 46, situation: '귀가 인사', ko: '조심히 들어가.', native: 'Get home safely.', keywords: ['get', 'home'] },
  { id: 47, situation: '확실한 이해', ko: '이제 무슨 말인지 딱 알겠어.', native: 'I got it.', keywords: ['got', 'it'] },
  { id: 48, situation: '설득 성공', ko: '내가 결국 그 사람 설득해냈어.', native: 'I got him to agree.', keywords: ['got', 'him'] },
  { id: 49, situation: '연락 수신', ko: '방금 회사에서 연락 받았어.', native: 'I just got a call from work.', keywords: ['got', 'call'] },
  { id: 50, situation: '잠깐 휴식', ko: '잠시 바람 쐴 겸 커피 한잔하자.', native: "Why don't we take a coffee break?", keywords: ['coffee', 'break'] },

  // [51~100] 시간·책임·칭찬·감정·현실 반응
  { id: 51, situation: '소요 시간', ko: '이거 끝내는 데 얼마나 걸릴까?', native: 'How long would it take?', keywords: ['how', 'long', 'take'] },
  { id: 52, situation: '바통 이어받기', ko: '여기부터는 내가 이어서 할게.', native: "I'll take it from here.", keywords: ['take', 'from', 'here'] },
  { id: 53, situation: '한턱 내기', ko: '언제 내가 커피 한잔 살게.', native: "I'd like to take you out for coffee.", keywords: ['take', 'out'] },
  { id: 54, situation: '책임감', ko: '자기 행동에 책임은 져야지.', native: 'Take responsibility for your actions.', keywords: ['responsibility'] },
  { id: 55, situation: '기회 활용', ko: '이번 기회를 제대로 살려봐.', native: 'Take advantage of this opportunity.', keywords: ['take', 'advantage'] },
  { id: 56, situation: '신세 사양', ko: '계속 신세 지기만 할 순 없지.', native: "I don't wanna take advantage of you.", keywords: ['take', 'advantage'] },
  { id: 57, situation: '자리 뜨기', ko: '나 이제 슬슬 가봐야 할 것 같아.', native: 'I gotta take off.', keywords: ['take', 'off'] },
  { id: 58, situation: '추측 / 공감', ko: '오늘 하루 엄청 피곤했겠다.', native: 'You must be tired.', keywords: ['must', 'tired'] },
  { id: 59, situation: '호평 전달', ko: '다들 네 얘기 좋게 하시더라.', native: 'Everyone speaks highly of you.', keywords: ['speaks', 'highly'] },
  { id: 60, situation: '찰떡 어울림', ko: '그거 너랑 진짜 잘 어울린다.', native: 'It suits you well.', keywords: ['suits', 'well'] },
  { id: 61, situation: '자연스러운 호감', ko: '그 셔츠 색깔 참 예쁘다.', native: 'I like your shirt.', keywords: ['like', 'shirt'] },
  { id: 62, situation: '조심스러운 질문', ko: '실례가 안 된다면 무슨 일 하세요?', native: 'If you don't mind me asking, what do you do?', keywords: ['mind', 'asking'] },
  { id: 63, situation: '하루 안부', ko: '오늘 하루 어땠어?', native: 'How was your day?', keywords: ['how', 'day'] },
  { id: 64, situation: '평범한 근황', ko: '뭐 늘 똑같지.', native: 'Same old, same old.', keywords: ['same', 'old'] },
  { id: 65, situation: '선약 있음', ko: '그날은 이미 약속이 있어.', native: 'I already have plans.', keywords: ['have', 'plans'] },
  { id: 66, situation: '깔끔함 타박', ko: '너무 깔끔 떨면서 스트레스받지 마.', native: 'Stop being such a neat freak!', keywords: ['neat', 'freak'] },
  { id: 67, situation: '당황 진정', ko: '너무 놀라지 마, 진정해.', native: "Don't freak out.", keywords: ['freak', 'out'] },
  { id: 68, situation: '진짜 맛집/실력', ko: '거기 진짜 끝내주게 잘해.', native: 'That place is legit.', keywords: ['legit'] },
  { id: 69, situation: '가성비 합리화', ko: '그래도 싼맛에 샀잖아.', native: 'At least it was cheap.', keywords: ['at', 'least', 'cheap'] },
  { id: 70, situation: '합리적 가격', ko: '가격이 꽤 괜찮은 편이야.', native: 'I find it affordable.', keywords: ['affordable'] },
  { id: 71, situation: '현명한 소비', ko: '돈 관리를 참 똑부러지게 해.', native: "She's smart with money.", keywords: ['smart', 'money'] },
  { id: 72, situation: '낯선 느낌', ko: '오늘따라 왜 이렇게 이상하게 굴어?', native: "You're acting weird today.", keywords: ['acting', 'weird'] },
  { id: 73, situation: '어중간한 느낌', ko: '뭔가 살짝 출출한 것 같기도 해.', native: "I'm kind of hungry.", keywords: ['kind', 'hungry'] },
  { id: 74, situation: '어수선함 사과', ko: '방이 좀 어질러져 있어서 미안해.', native: 'Sorry about the mess.', keywords: ['mess'] },
  { id: 75, situation: '망침 주의', ko: '이번 기회 괜히 망치지 마.', native: "Don't mess it up.", keywords: ['mess', 'up'] },
  { id: 76, situation: '예상 못함 / 예감', ko: '이렇게 흘러갈 줄은 몰랐어.', native: "I didn't see this coming.", keywords: ['see', 'coming'] },
  { id: 77, situation: '방문 이유', ko: '여기 무슨 일로 오셨어요?', native: 'What brings you here?', keywords: ['brings', 'here'] },
  { id: 78, situation: '첫 대면 반가움', ko: '직접 뵈니까 훨씬 반갑네요.', native: "It's nice to meet you in person.", keywords: ['in', 'person'] },
  { id: 79, situation: '연락 시도', ko: '아까부터 계속 연락하려 했어.', native: "I've been trying to reach you.", keywords: ['reach'] },
  { id: 80, situation: '끌리는 기분', ko: '오늘 뭐 먹고 싶은 기분이야?', native: 'What are you in the mood for?', keywords: ['mood'] },
  { id: 81, situation: '부담 없는 도움', ko: '내가 거들 만한 게 있을까?', native: 'Is there anything I can do?', keywords: ['anything', 'do'] },
  { id: 82, situation: '추가 도움', ko: '더 필요한 거 있으세요?', native: 'Is there anything else I can do?', keywords: ['anything', 'else'] },
  { id: 83, situation: '정중한 소개', ko: '먼저 자기소개부터 드릴게요.', native: 'Allow me to introduce myself.', keywords: ['allow', 'introduce'] },
  { id: 84, situation: '나중 회답', ko: '확인해 보고 다시 말씀드려도 될까요?', native: 'Can I get back to you on that?', keywords: ['get', 'back'] },
  { id: 85, situation: '전문 영역 밖', ko: '그건 제 전문 분야는 아니라서요.', native: "That's outside my area of expertise.", keywords: ['expertise'] },
  { id: 86, situation: '시간 내줌 감사', ko: '바쁘신데 시간 내주셔서 감사해요.', native: 'Thanks for taking time out of your schedule.', keywords: ['taking', 'time'] },
  { id: 87, situation: '일 마무리', ko: '이쯤에서 슬슬 마무리하자.', native: "Let's wrap it up.", keywords: ['wrap', 'up'] },
  { id: 88, situation: '퇴근/귀가 제안', ko: '오늘 일은 여기까지 하고 집에 가자.', native: "Let's call it a day.", keywords: ['call', 'day'] },
  { id: 89, situation: '용무 처리', ko: '나 잠깐 볼일 좀 보고 올게.', native: 'I have to run some errands.', keywords: ['errands'] },
  { id: 90, situation: '만회 의지', ko: '이번 실수는 꼭 만회할게.', native: 'Let me make it up to you.', keywords: ['make', 'up'] },
  { id: 91, situation: '대접 선언', ko: '오늘 점심은 내가 쏠게, 먹고 싶은 거 골라.', native: 'Lunch is my treat.', keywords: ['treat'] },
  { id: 92, situation: '한 잔 계산', ko: '첫 잔은 내가 낼게.', native: 'First round is on me.', keywords: ['on', 'me'] },
  { id: 93, situation: '호의 고집', ko: '이번엔 내가 낼게, 사양 마.', native: 'Let me get this. I insist.', keywords: ['insist'] },
  { id: 94, situation: '최소한의 도리', ko: '바래다주는 것쯤이야 당연히 해야지.', native: "It's the least I can do.", keywords: ['least', 'do'] },
  { id: 95, situation: '악의 없는 실수', ko: '일부러 그런 건 아니고 진짜 실수였어.', native: 'It was an honest mistake.', keywords: ['honest', 'mistake'] },
  { id: 96, situation: '탄탄한 아이디어', ko: '꽤 탄탄하고 괜찮은 생각이야.', native: "That's a solid idea.", keywords: ['solid'] },
  { id: 97, situation: '미리 귀띔 감사', ko: '미리 귀띔해 줘서 고마워.', native: 'Thanks for the heads up.', keywords: ['heads', 'up'] },
  { id: 98, situation: '참석 회신', ko: '금요일까지 참석 여부 알려주세요.', native: 'Please RSVP by Friday.', keywords: ['rsvp'] },
  { id: 99, situation: '방문 약속', ko: '거기로 갈게.', native: "I'll be there.", keywords: ['be', 'there'] },
  { id: 100, situation: '불참 양해', ko: '가려고 했는데 못 갈 것 같아.', native: "I don't think I can make it.", keywords: ['make', 'it'] },

  // [101~150] 소통 예절·이메일·변화·결정·바쁨
  { id: 101, situation: '확인 기회 묻기', ko: '혹시 내 메시지 확인해 볼 시간 있었어?', native: 'Did you get a chance to check my message?', keywords: ['chance'] },
  { id: 102, situation: '사적 질문 양해', ko: '여쭤봐도 될지 모르겠지만 결혼하셨어요?', native: 'If you don't mind me asking, are you married?', keywords: ['mind', 'asking'] },
  { id: 103, situation: '정중한 이의', ko: '죄송하지만 이건 좀 아닌 것 같아요.', native: "With all due respect, this doesn't feel right.", keywords: ['due', 'respect'] },
  { id: 104, situation: '가능한 요청', ko: '가능하면 조용한 자리로 부탁드려요.', native: 'Can I get a quiet seat if possible?', keywords: ['if', 'possible'] },
  { id: 105, situation: '조심스러운 문의', ko: '오늘 저녁에 시간 되시는지 궁금했어요.', native: 'I was wondering if you were free tonight.', keywords: ['wondering'] },
  { id: 106, situation: '감사 응답', ko: '별말씀을요, 당연히 해야죠.', native: 'My pleasure.', keywords: ['pleasure'] },
  { id: 107, situation: '안부 인사', ko: '잘 지내고 계시길 바라요.', native: 'I hope you are doing well.', keywords: ['hope', 'well'] },
  { id: 108, situation: '활기찬 인사', ko: '오늘 하루도 잘 보내고 있길 바라.', native: 'I hope you are having a great day.', keywords: ['great', 'day'] },
  { id: 109, situation: '반가운 소식', ko: '연락 줘서 정말 반가워.', native: "It's great to hear from you.", keywords: ['hear', 'from'] },
  { id: 110, situation: '기분 좋은 의외성', ko: '진짜 뜻밖의 반가운 연락인데!', native: 'What a nice surprise!', keywords: ['surprise'] },
  { id: 111, situation: '첨부 안내', ko: '첨부 파일 확인 부탁드립니다.', native: 'Please see the attached file.', keywords: ['attached'] },
  { id: 112, situation: '참조 공유', ko: '이 메일에 민수도 참조로 넣었어.', native: "I CC'd Minsu on this email.", keywords: ['cc'] },
  { id: 113, situation: '정보 전달', ko: '그 내용 나한테도 전달해 줄 수 있어?', native: 'Could you forward me that info?', keywords: ['forward'] },
  { id: 114, situation: '후속 확인', ko: '그 건은 그 뒤로 어떻게 됐어?', native: 'Did you follow up on that?', keywords: ['follow', 'up'] },
  { id: 115, situation: '회의 후속 연락', ko: '지난 회의 건 이어서 연락드렸어요.', native: 'I wanted to follow up on our meeting.', keywords: ['follow', 'up'] },
  { id: 116, situation: '휴가 문의', ko: '이번 주 금요일에 쉬어도 괜찮을까요?', native: 'Is it okay if I take Friday off?', keywords: ['take', 'off'] },
  { id: 117, situation: '공지 안내', ko: '내일 사무실 휴무인 점 참고해 주세요.', native: 'Please note that the office is closed tomorrow.', keywords: ['please', 'note'] },
  { id: 118, situation: '기억 메모', ko: '중요한 얘기니까 꼭 메모해 둘게.', native: "I'll make a note of it.", keywords: ['make', 'note'] },
  { id: 119, situation: '기한 준수', ko: '보고서는 2시까지 내면 돼.', native: 'You need to turn in the report by two.', keywords: ['by'] },
  { id: 120, situation: '지속 시간', ko: '어젯밤엔 2시까지 쭉 작업했어.', native: 'I stayed up until two working.', keywords: ['until'] },
  { id: 121, situation: '추가 문의 안내', ko: '더 궁금한 점 있으면 말씀해 주세요.', native: 'Let me know if you have any further questions.', keywords: ['further'] },
  { id: 122, situation: '답신 기대', ko: '좋은 소식 기다리고 있을게요.', native: 'I look forward to hearing from you.', keywords: ['look', 'forward'] },
  { id: 123, situation: '상황 공유 요청', ko: '진행 상황 계속 공유해 줘.', native: 'Keep me in the loop.', keywords: ['in', 'loop'] },
  { id: 124, situation: '도움 되길 바람', ko: '조금이나마 도움이 됐으면 좋겠어.', native: 'I hope this helps.', keywords: ['hope', 'helps'] },
  { id: 125, situation: '빠른 회신 약속', ko: '되는 대로 바로 연락드릴게요.', native: "I'll get back to you as soon as I can.", keywords: ['get', 'back'] },
  { id: 126, situation: '나이 변화', ko: '올해 내가 마흔이 되네.', native: 'I am turning forty this year.', keywords: ['turning'] },
  { id: 127, situation: '내 차례', ko: '이제 내 차례야.', native: "It's my turn.", keywords: ['turn'] },
  { id: 128, situation: '국면 반전', ko: '분명히 상황은 다시 좋아질 거야.', native: 'Things will turn around.', keywords: ['turn', 'around'] },
  { id: 129, situation: '일이 잘 풀림', ko: '모든 일이 잘 풀리길 바랄게.', native: 'I hope everything works out for you.', keywords: ['works', 'out'] },
  { id: 130, situation: '결론 드러남', ko: '알고 보니 나랑은 잘 안 맞더라.', native: "Turns out it wasn't for me.", keywords: ['turns', 'out'] },
  { id: 131, situation: '전환 가능성', ko: '좋은 기회로 이어질 수도 있잖아.', native: 'It might turn into a great opportunity.', keywords: ['turn', 'into'] },
  { id: 132, situation: '기기 켜기', ko: '에어컨 좀 켜 줄 수 있어?', native: 'Can you turn on the air?', keywords: ['turn', 'on'] },
  { id: 133, situation: '온도 높이기', ko: '좀 쌀쌀한데 난방 좀 높여 줘.', native: "It's cold. Turn up the heat.", keywords: ['turn', 'up'] },
  { id: 134, situation: '정중한 거절', ko: '고맙지만 그 제안은 사양해야 할 것 같아.', native: "I'm gonna have to turn your offer down.", keywords: ['turn', 'down'] },
  { id: 135, situation: '어쩔 수 없는 선택', ko: '이번엔 다음 기회로 미뤄야 할 것 같아.', native: "I'm gonna have to take a rain check.", keywords: ['have', 'to'] },
  { id: 136, situation: '최고의 기분', ko: '오늘 네 덕분에 기분 완전 좋아졌어.', native: 'You made my day.', keywords: ['made', 'day'] },
  { id: 137, situation: '처음부터 직접', ko: '이거 처음부터 끝까지 내가 직접 만들었어.', native: 'I made it from scratch.', keywords: ['from', 'scratch'] },
  { id: 138, situation: '성사 의지', ko: '어떻게든 되게 만들어 볼게.', native: "I'll make it work.", keywords: ['make', 'work'] },
  { id: 139, situation: '결정 권한 선 긋기', ko: '그건 네가 결정할 일이 아니야.', native: "That's not your decision to make.", keywords: ['decision'] },
  { id: 140, situation: '불편함 표현', ko: '그 질문에 답하기는 좀 곤란하네.', native: "I don't feel comfortable answering that.", keywords: ['comfortable'] },
  { id: 141, situation: '필수 여부 확인', ko: '그거 꼭 해야 되는 거야, 선택이야?', native: 'Is it mandatory or optional?', keywords: ['mandatory', 'optional'] },
  { id: 142, situation: '전력 다함', ko: '이 문제 해결하려고 다들 애쓰고 있어.', native: "We're making every effort to fix this.", keywords: ['every', 'effort'] },
  { id: 143, situation: '최대 활용', ko: '오늘 하루 알차게 잘 보내!', native: 'Make the most of your day!', keywords: ['most', 'day'] },
  { id: 144, situation: '재발 방지 약속', ko: '다시는 이런 일 없게 확실히 할게.', native: "I'll make sure this doesn't happen again.", keywords: ['make', 'sure'] },
  { id: 145, situation: '의견 요청/감사', ko: '네 의견이 좀 필요해.', native: 'I need your input.', keywords: ['input'] },
  { id: 146, situation: '신속 처리 부탁', ko: '혹시 좀 더 빨리 진행해 줄 수 있을까?', native: 'Is there any way you could expedite this?', keywords: ['expedite'] },
  { id: 147, situation: '업무 폭주', ko: '지금 일이 너무 많아서 정신이 없어.', native: "I'm swamped right now.", keywords: ['swamped'] },
  { id: 148, situation: '할 일 산더미', ko: '오늘 할 일이 엄청나게 쌓였어.', native: "I'm slammed with work.", keywords: ['slammed'] },
  { id: 149, situation: '스스로 칭찬', ko: '오늘 진짜 수고했어, 스스로 토닥여 줘.', native: 'Give yourself a pat on the back.', keywords: ['pat', 'back'] },
  { id: 150, situation: '상대 공로 인정', ko: '너 없었으면 절대 못 했을 거야.', native: "I couldn't have done this without you.", keywords: ['without', 'you'] },

  // [151~200] 거리·감정·움직임·성과·직장 생활
  { id: 151, situation: '근처 위치', ko: '바로 이 근처에 괜찮은 카페가 있어.', native: "There's a great café down the street.", keywords: ['down', 'street'] },
  { id: 152, situation: '앞으로의 도움', ko: '살아가면서 분명 큰 도움이 될 거야.', native: "It'll help you down the road.", keywords: ['down', 'road'] },
  { id: 153, situation: '장기적 관점', ko: '길게 보면 우리한테 이득이 될 거야.', native: "It'll help us in the long run.", keywords: ['long', 'run'] },
  { id: 154, situation: '답답한 상황', ko: '이 상황 진짜 답답하고 막막하다.', native: 'This is frustrating.', keywords: ['frustrating'] },
  { id: 155, situation: '민망함 달래기', ko: '누구나 그럴 수 있으니까 너무 민망해 마.', native: "Don't be embarrassed.", keywords: ['embarrassed'] },
  { id: 156, situation: '충격적 소식', ko: '정말 너무 충격적인 소식이야.', native: "It's devastating news.", keywords: ['devastating'] },
  { id: 157, situation: '속상함 해명', ko: '널 기분 나쁘게 하려던 건 아니었어.', native: "I didn't mean to upset you.", keywords: ['upset'] },
  { id: 158, situation: '굴욕감 표현', ko: '솔직히 좀 굴욕적이라고 느꼈어.', native: 'I find it humiliating.', keywords: ['humiliating'] },
  { id: 159, situation: '급한 용무', ko: '갑자기 일이 생겨서 나 먼저 가봐야 해.', native: "Something's come up, and I gotta run.", keywords: ['gotta', 'run'] },
  { id: 160, situation: '볼일 보기', ko: '나 잠깐 볼일 좀 보러 나가야 해.', native: 'I need to run some errands.', keywords: ['run', 'errands'] },
  { id: 161, situation: '정신없는 이동', ko: '하루 종일 이리저리 뛰어다니느라 진이 빠져.', native: "I've been running around all day.", keywords: ['running', 'around'] },
  { id: 162, situation: '담당자 연결', ko: '담당하시는 분과 통화할 수 있을까요?', native: 'May I speak to the person in charge?', keywords: ['in', 'charge'] },
  { id: 163, situation: '일정 지연', ko: '회의가 예상보다 늦게 끝났어.', native: 'My meeting ran late.', keywords: ['ran', 'late'] },
  { id: 164, situation: '우연한 조우/난관', ko: '여기서 우연히 마주치다니 반갑네!', native: 'Glad I ran into you.', keywords: ['ran', 'into'] },
  { id: 165, situation: '뜻밖의 만남/발견', ko: '어쩌다 보니 꽤 재밌는 글을 발견했어.', native: 'I ran across something interesting.', keywords: ['ran', 'across'] },
  { id: 166, situation: '의견 먼저 묻기', ko: '진행하기 전에 그분한테 먼저 슬쩍 물어보자.', native: "Let's run this by him first.", keywords: ['run', 'by'] },
  { id: 167, situation: '시간/인내 부족', ko: '시간이 얼마 안 남았어, 서두르자.', native: "We're running out of time.", keywords: ['running', 'out'] },
  { id: 168, situation: '빠른 훑어보기', ko: '목록만 빠르게 한 번 훑어보자.', native: "Let's quickly run through the list.", keywords: ['run', 'through'] },
  { id: 169, situation: '잠시 양해', ko: '잠시만 기다려 주세요.', native: 'Please bear with me.', keywords: ['bear', 'with'] },
  { id: 170, situation: '그 정도 수준', ko: '생각보다 그렇게 나쁘진 않아.', native: "It's not that bad.", keywords: ['not', 'that', 'bad'] },
  { id: 171, situation: '신세/사과 빚', ko: '이건 진짜 내가 한잔 사야겠다.', native: 'I owe you a drink.', keywords: ['owe'] },
  { id: 172, situation: '서둘러 출발', ko: '이제 슬슬 출발하자.', native: "Let's hit the road.", keywords: ['hit', 'road'] },
  { id: 173, situation: '진심 고마움', ko: '네가 해준 거 정말 고맙게 생각해.', native: 'We appreciate you.', keywords: ['appreciate'] },
  { id: 174, situation: '어림짐작 시점', ko: '아마 다섯 시 반쯤 됐을 거야.', native: "It's 5:30-ish.", keywords: ['ish'] },
  { id: 175, situation: '여유 공간', ko: '디저트 먹을 배는 남겨 둬야지.', native: 'Save room for dessert.', keywords: ['room', 'dessert'] },
  { id: 176, situation: '개선 여지', ko: '아직 더 다듬을 여지가 있어.', native: "There's room for improvement.", keywords: ['room', 'improvement'] },
  { id: 177, situation: '완벽한 성공', ko: '발표 진짜 완벽하게 해냈어!', native: 'You nailed the presentation!', keywords: ['nailed'] },
  { id: 178, situation: '인상적 성과', ko: '결과물이 정말 인상적이네.', native: 'Impressive job!', keywords: ['impressive'] },
  { id: 179, situation: '충분한 자격', ko: '넌 그럴 만한 자격이 충분해.', native: 'You deserve it.', keywords: ['deserve'] },
  { id: 180, situation: '다독이는 칭찬', ko: '그래, 아주 잘했어!', native: 'Atta boy!', keywords: ['atta'] },
  { id: 181, situation: '이력서 칭찬', ko: '이력서가 꽤 탄탄하게 잘 쓰였네.', native: 'Impressive resume.', keywords: ['resume'] },
  { id: 182, situation: '예정된 일정', ko: '오늘 저녁에 친구 만나기로 했어.', native: "I'm supposed to meet my friends.", keywords: ['supposed', 'to'] },
  { id: 183, situation: '기대와 다른 상황', ko: '원래는 쉽고 재밌어야 하는 거잖아.', native: 'This was supposed to be easy.', keywords: ['supposed', 'be'] },
  { id: 184, situation: '황당한 의문', ko: '도대체 무슨 뜻으로 하는 말이야?', native: "What's that supposed to mean?", keywords: ['supposed', 'mean'] },
  { id: 185, situation: '이직 준비 중', ko: '지금은 쉬면서 다음 일자리를 알아보는 중이야.', native: "I'm in between jobs right now.", keywords: ['in', 'between', 'jobs'] },
  { id: 186, situation: '명함 건네기', ko: '제 명함 여기 있습니다.', native: "Here's my card.", keywords: ['my', 'card'] },
  { id: 187, situation: '매장 서비스', ko: '이건 저희가 서비스로 드리는 거예요.', native: "It's on the house.", keywords: ['on', 'house'] },
  { id: 188, situation: '정중한 한턱', ko: '오늘은 제가 대접할게요.', native: 'My treat.', keywords: ['treat'] },
  { id: 189, situation: '세월 빠름', ko: '시간 진짜 빨리 간다.', native: 'Time flies.', keywords: ['time', 'flies'] },
  { id: 190, situation: '자리 비움', ko: '지금 잠깐 자리 비우셨어요.', native: "He's out of the office.", keywords: ['out', 'office'] },
  { id: 191, situation: '성향 표현', ko: '난 커피를 그렇게 즐기는 편은 아냐.', native: "I'm not much of a coffee person.", keywords: ['coffee', 'person'] },
  { id: 192, situation: '휴학 경험', ko: '한 학기 휴학하고 다녀왔어.', native: 'I took a semester off.', keywords: ['semester', 'off'] },
  { id: 193, situation: '출산 휴가', ko: '지금 출산 휴가 들어가셨어.', native: "She's on maternity leave.", keywords: ['maternity', 'leave'] },
  { id: 194, situation: '긴급도 강조', ko: '시급한 건이라 이것부터 봐줘.', native: "Could you prioritize this? It's time-sensitive.", keywords: ['time', 'sensitive'] },
  { id: 195, situation: '빠른 처리 감사', ko: '일 처리 빠르게 해줘서 고마워.', native: 'Thank you for the quick turnaround.', keywords: ['turnaround'] },
  { id: 196, situation: '신속한 응답 감사', ko: '답변 빨리 줘서 고마워요.', native: 'Thank you for being responsive.', keywords: ['responsive'] },
  { id: 197, situation: '불러서 옴', ko: '저 찾으셨어요?', native: 'You wanted to see me?', keywords: ['wanted', 'see'] },
  { id: 198, situation: '가능성 타진', ko: '할 수 있는 게 있는지 한번 알아볼게.', native: "I'll see what I can do.", keywords: ['see', 'what', 'do'] },
  { id: 199, situation: '주차 확인', ko: '주차 등록 좀 해 주실 수 있나요?', native: 'Could you validate my parking?', keywords: ['validate', 'parking'] },
  { id: 200, situation: '핵심 요약', ko: '지금까지 얘기한 것만 짧게 정리하자.', native: "Let's recap.", keywords: ['recap'] },

  // [201~250] 협업·대화 예절·식사 자리·시간 감각
  { id: 201, situation: '중단 지점 재개', ko: '아까 멈췄던 부분부터 이어서 하자.', native: "Let's pick up where we left off.", keywords: ['left', 'off'] },
  { id: 202, situation: '부연 설명 요청', ko: '조금만 더 자세히 설명해 줄 수 있어?', native: 'Could you elaborate?', keywords: ['elaborate'] },
  { id: 203, situation: '순서별 안내', ko: '처음부터 차근차근 설명해 줄게.', native: 'Let me walk you through this.', keywords: ['walk', 'through'] },
  { id: 204, situation: '놓친 내용 공유', ko: '빠졌던 부분 상황 좀 알려줄 수 있어?', native: 'Could you fill me in on that?', keywords: ['fill', 'in'] },
  { id: 205, situation: '부담 없는 문의', ko: '궁금한 점 있으면 언제든 편하게 연락해.', native: 'Please feel free to reach out.', keywords: ['feel', 'free'] },
  { id: 206, situation: '살짝 손보기', ko: '디테일만 살짝 다듬으면 될 것 같아.', native: 'It just needs a little tweak.', keywords: ['tweak'] },
  { id: 207, situation: '장단점 비교', ko: '장단점을 차분히 따져보자.', native: "Let's weigh the pros and cons.", keywords: ['pros', 'cons'] },
  { id: 208, situation: '선택지 검토', ko: '선택지들을 좀 더 따져봐야겠어.', native: 'I need to weigh my options.', keywords: ['weigh', 'options'] },
  { id: 209, situation: '최우선 순위', ko: '이걸 최우선으로 두고 먼저 할게.', native: "I'll make it my top priority.", keywords: ['top', 'priority'] },
  { id: 210, situation: '우선 처리 요청', ko: '이 건을 먼저 처리해 주시면 좋겠어요.', native: 'I hope you prioritize this.', keywords: ['prioritize'] },
  { id: 211, situation: '기꺼운 도움', ko: '물론이지, 기꺼이 도와줄게.', native: "I'd be happy to help you.", keywords: ['happy', 'help'] },
  { id: 212, situation: '식사 인사', ko: '저녁 맛있게 드세요.', native: 'Enjoy your dinner.', keywords: ['enjoy', 'dinner'] },
  { id: 213, situation: '남은 시간 인사', ko: '남은 하루도 잘 보내세요.', native: 'Enjoy the rest of your day.', keywords: ['rest', 'day'] },
  { id: 214, situation: '즐거움 표현', ko: '같이 있으면 참 즐거운 사람이야.', native: 'I enjoy their company.', keywords: ['enjoy', 'company'] },
  { id: 215, situation: '기다림 사과', ko: '오래 기다리게 해서 미안해.', native: 'Sorry to keep you waiting.', keywords: ['keep', 'waiting'] },
  { id: 216, situation: '잠시 자리 비움', ko: '잠깐만 자리 좀 비워도 될까요?', native: 'Could you excuse me for a second?', keywords: ['excuse', 'second'] },
  { id: 217, situation: '먼저 하라는 양보', ko: '아, 먼저 말씀하세요.', native: 'Go ahead.', keywords: ['go', 'ahead'] },
  { id: 218, situation: '말 끼어들기 양해', ko: '바쁜데 잠깐 말 끊어서 미안해.', native: 'Sorry to interrupt.', keywords: ['interrupt'] },
  { id: 219, situation: '아쉬운 바람', ko: '그럴 수 있으면 좋겠지만 아쉽네.', native: "I wish I could, but I can't.", keywords: ['wish', 'could'] },
  { id: 220, situation: '도움 청하기', ko: '나 뭐 좀 살짝만 거들어 줄 수 있어?', native: 'Could you help me out with this?', keywords: ['help', 'out'] },
  { id: 221, situation: '행운 기원', ko: '잘 되길 응원할게!', native: 'Wish me luck.', keywords: ['wish', 'luck'] },
  { id: 222, situation: '응원 겸 여유', ko: '네가 알아서 잘하겠지만 그래도 파이팅!', native: 'Good luck, not that you need it.', keywords: ['not', 'that', 'need'] },
  { id: 223, situation: '정중한 의사 표명', ko: '그 문제는 따로 얘기하고 싶지 않아요.', native: "I don't wish to discuss it.", keywords: ['wish', 'discuss'] },
  { id: 224, situation: '쾌유/안부 바람', ko: '얼른 낫길 바랄게.', native: 'I hope you get better soon.', keywords: ['hope', 'better'] },
  { id: 225, situation: '핵심 인사이트', ko: '오늘 얻은 핵심 포인트가 뭐야?', native: 'What was your key takeaway?', keywords: ['takeaway'] },
  { id: 226, situation: '좌석 선택', ko: '테이블로 앉으실래요, 부스석으로 앉으실래요?', native: 'Table or booth?', keywords: ['table', 'booth'] },
  { id: 227, situation: '테라스 안내', ko: '일행분들은 테라스 쪽에 계세요.', native: "Your group's on the patio.", keywords: ['patio'] },
  { id: 228, situation: '인원 확인', ko: '총 몇 분이세요?', native: 'How many in your party?', keywords: ['party'] },
  { id: 229, situation: '예약자명 확인', ko: '제 이름으로 예약되어 있을 거예요.', native: 'It should be under my name.', keywords: ['under', 'name'] },
  { id: 230, situation: '예약 완료', ko: '미리 예약해 뒀어요.', native: 'I made a reservation.', keywords: ['reservation'] },
  { id: 231, situation: '물 선택', ko: '그냥 일반 물로 주세요.', native: "Tap water's fine.", keywords: ['tap', 'water'] },
  { id: 232, situation: '초안 평가', ko: '이 초안 꽤 괜찮아 보인다.', native: 'This draft looks solid.', keywords: ['draft', 'solid'] },
  { id: 233, situation: '구성 포함 여부', ko: '이 메뉴에 음료도 같이 나와요?', native: 'Does it come with a drink?', keywords: ['come', 'with'] },
  { id: 234, situation: '둘만의 시간', ko: '잠시만 우리끼리 얘기할 시간 좀 주실래요?', native: 'Can you give us a minute?', keywords: ['give', 'minute'] },
  { id: 235, situation: '남은 음식 포장', ko: '남은 거 포장 용기 좀 받을 수 있을까요?', native: 'Can I have a to-go box?', keywords: ['to', 'go', 'box'] },
  { id: 236, situation: '간단 요약 / 물건 두기', ko: '간단히 말해서 우리 탓은 아니야.', native: "Simply put, it's not our fault.", keywords: ['simply', 'put'] },
  { id: 237, situation: '두고 옴', ko: '가게에 지갑 두고 온 것 같아.', native: 'I think I left my wallet there.', keywords: ['left', 'wallet'] },
  { id: 238, situation: '후한 인심', ko: '정말 통 크고 후하시네요.', native: "You're so generous.", keywords: ['generous'] },
  { id: 239, situation: '진심 어린 축하', ko: '정말 잘 됐다, 진심으로 축하해!', native: "I'm so happy for you.", keywords: ['happy', 'for'] },
  { id: 240, situation: '벅찬 감정', ko: '할 일이 너무 많아서 벅차다.', native: "I have too much on my plate. It's overwhelming.", keywords: ['overwhelming'] },
  { id: 241, situation: '시간 날 때 연락', ko: '시간 날 때 전화 한통 줘.', native: 'Please call me when you get a chance.', keywords: ['when', 'chance'] },
  { id: 242, situation: '여유 되면 추천', ko: '시간 되면 한번 구경해 봐.', native: 'You should check it out if you get a chance.', keywords: ['if', 'chance'] },
  { id: 243, situation: '적극적인 태도', ko: '이제 팔 걷어붙이고 제대로 해보자.', native: 'We need to roll up our sleeves.', keywords: ['sleeves'] },
  { id: 244, situation: '완전한 이해', ko: '네, 완전히 확실히 이해했어요.', native: "Yes, it's crystal clear.", keywords: ['crystal', 'clear'] },
  { id: 245, situation: '연중무휴 / 늘', ko: '거긴 연중무휴로 운영해.', native: 'They are open 24-7.', keywords: ['24'] },
  { id: 246, situation: '하룻밤 고민', ko: '하루 자고 곰곰이 생각해 볼게.', native: 'Let me sleep on it.', keywords: ['sleep', 'on'] },
  { id: 247, situation: '다음 기회 기약', ko: '오늘은 힘들 것 같아서 다음으로 미뤄도 될까?', native: 'Can I take a rain check?', keywords: ['rain', 'check'] },
  { id: 248, situation: '일정 포화', ko: '지금은 할 일이 너무 많아서 여력이 없어.', native: "My plate's full at the moment.", keywords: ['plate', 'full'] },
  { id: 249, situation: '식사/전화 중 대화', ko: '점심 먹으면서 편하게 얘기하자.', native: "Let's discuss this over lunch.", keywords: ['over', 'lunch'] },
  { id: 250, situation: '늦은 근무', ko: '오늘 밤엔 좀 늦게까지 일해야 해.', native: 'I need to work late tonight.', keywords: ['work', 'late'] },

  // [251~300] 일·취향·맛·실수·태도·여유
  { id: 251, situation: '퇴근 시간', ko: '오늘 몇 시에 퇴근해?', native: 'What time do you get off work?', keywords: ['get', 'off'] },
  { id: 252, situation: '노력의 결실', ko: '그동안 고생한 보람이 제대로 났네!', native: 'Your hard work just paid off.', keywords: ['paid', 'off'] },
  { id: 253, situation: '집중 중인 작업', ko: '지금 뭐에 그렇게 열중하고 있어?', native: 'What are you working on?', keywords: ['working', 'on'] },
  { id: 254, situation: '일정 맞춰 조율', ko: '네 일정에 맞춰서 어떻게든 조율해 볼게.', native: "We'll work around your schedule.", keywords: ['work', 'around'] },
  { id: 255, situation: '어려움 돌파', ko: '우리라면 이 고비도 잘 넘길 수 있어.', native: 'We can work through this.', keywords: ['work', 'through'] },
  { id: 256, situation: '기분 전환 간식', ko: '당 떨어졌을 때 먹으려고 사 왔어.', native: 'Got you a little pick-me-up.', keywords: ['pick', 'me', 'up'] },
  { id: 257, situation: '어디든 좋음', ko: '난 어디든 다 좋아, 상관없어.', native: "Anywhere. It doesn't matter to me.", keywords: ['doesnt', 'matter'] },
  { id: 258, situation: '유연한 수용', ko: '난 뭘 하든 다 괜찮아.', native: "I'm good with whatever.", keywords: ['good', 'whatever'] },
  { id: 259, situation: '참여 의향 묻기', ko: '한잔 더 할 생각 있어?', native: 'Are you up for another drink?', keywords: ['up', 'for'] },
  { id: 260, situation: '약속 재확인', ko: '오늘 밤에 만나는 거 변함없지?', native: 'Are we still meeting tonight?', keywords: ['still', 'meeting'] },
  { id: 261, situation: '거절 사양', ko: '이번엔 거절 안 받을 거야, 그냥 받아.', native: "I won't take no for an answer.", keywords: ['take', 'no'] },
  { id: 262, situation: '딱 필요한 순간', ko: '지금 커피 한잔하면 딱 좋겠다.', native: 'I could use a coffee.', keywords: ['could', 'use'] },
  { id: 263, situation: '상대 위한 배려', ko: '필요할 것 같아서 커피 좀 가져왔어.', native: 'I thought you could use some coffee.', keywords: ['could', 'use'] },
  { id: 264, situation: '요리 칭찬', ko: '진짜 맛있다, 요리 솜씨가 대단하네.', native: "This is delicious. You're a great cook.", keywords: ['delicious'] },
  { id: 265, situation: '풍부한 맛', ko: '맛이 깊고 풍미가 가득하네.', native: "It's full of flavor.", keywords: ['flavor'] },
  { id: 266, situation: '익숙지 않은 맛', ko: '뭔가 맛이 좀 낯설고 이상한데?', native: 'It tastes weird.', keywords: ['tastes', 'weird'] },
  { id: 267, situation: '단맛 취향', ko: '나는 원래 단 걸 별로 안 좋아해.', native: "I don't usually have a sweet tooth.", keywords: ['sweet', 'tooth'] },
  { id: 268, situation: '갑작스러운 당김', ko: '왠지 모르게 오늘 피자가 확 당기네.', native: "For some reason, I'm craving pizza.", keywords: ['craving'] },
  { id: 269, situation: '정중한 부탁', ko: '혹시 도와주실 수 있는 방법이 있을까요?', native: 'Is there any way you could help me?', keywords: ['any', 'way'] },
  { id: 270, situation: '틈새 일정 부탁', ko: '바쁘시겠지만 잠깐 짬 내서 봐주실 수 있나요?', native: 'Is there any way you could squeeze me in?', keywords: ['squeeze', 'in'] },
  { id: 271, situation: '쉽게 설명 요청', ko: '어려운 말 말고 알기 쉽게 말해 줘.', native: 'Keep it simple.', keywords: ['simple'] },
  { id: 272, situation: '정보 착오 정정', ko: '아, 제가 잘못 말씀드렸네요, 하나가 더 있어요.', native: 'My mistake, I had one more thing.', keywords: ['mistake'] },
  { id: 273, situation: '가벼운 실수 인정', ko: '아, 미안. 내가 잠깐 실수했어.', native: 'Oh, sorry. My bad.', keywords: ['my', 'bad'] },
  { id: 274, situation: '엉뚱한 농담', ko: '참 엉뚱하다니까, 못 말려.', native: "You're silly.", keywords: ['silly'] },
  { id: 275, situation: '짜증 나는 일', ko: '이 작업 진짜 속 터지게 귀찮네.', native: 'This project is a pain.', keywords: ['pain'] },
  { id: 276, situation: '호의 재확인', ko: '정말 그래도 되는 거야?', native: 'Are you sure?', keywords: ['sure'] },
  { id: 277, situation: '검토 부탁', ko: '보낸 문서 한번 훑어볼 시간 있었어?', native: 'Did you get a chance to look over that?', keywords: ['look', 'over'] },
  { id: 278, situation: '꼼꼼한 살핌', ko: '오늘 다뤄야 할 내용이 꽤 많네.', native: 'We have a lot to go over today.', keywords: ['go', 'over'] },
  { id: 279, situation: '철두철미함', ko: '그 사람은 일을 정말 꼼꼼하게 해.', native: "He's very thorough.", keywords: ['thorough'] },
  { id: 280, situation: '단골/최애 장소', ko: '거긴 내가 늘 즐겨 가는 단골 카페야.', native: "It's my go-to café.", keywords: ['go', 'to'] },
  { id: 281, situation: '서로 돕는 마음', ko: '너도 나였으면 똑같이 해줬을 거잖아.', native: 'I know you would have done the same.', keywords: ['same'] },
  { id: 282, situation: '공감 맞장구', ko: '나도 딱 그렇게 생각해.', native: 'That makes two of us.', keywords: ['two', 'of', 'us'] },
  { id: 283, situation: '간단한 질문', ko: '잠깐 간단히 물어볼 게 하나 있어요.', native: 'Just a quick question.', keywords: ['quick', 'question'] },
  { id: 284, situation: '잠깐의 대화', ko: '잠시 얘기 좀 나눌 수 있을까?', native: 'May I have a word with you?', keywords: ['have', 'word'] },
  { id: 285, situation: '약속 준수 당부', ko: '한 말은 꼭 지켜줘.', native: 'Keep your word.', keywords: ['keep', 'word'] },
  { id: 286, situation: '분위기/안부 확인', ko: '별일 없는 거지, 다 괜찮아?', native: 'Is everything okay?', keywords: ['everything', 'okay'] },
  { id: 287, situation: '격려 감사', ko: '응원해 줘서 진짜 고마워.', native: 'Thank you for the pep talk.', keywords: ['pep', 'talk'] },
  { id: 288, situation: '당연한 보답', ko: '그 누구보다 열심히 했으니 당연히 네 거지.', native: 'No one deserves it more than you.', keywords: ['deserves', 'more'] },
  { id: 289, situation: '편안한 환대', ko: '편하게 쉬고 있어.', native: 'Make yourself comfortable.', keywords: ['comfortable'] },
  { id: 290, situation: '아늑한 분위기', ko: '작고 아늑해서 참 좋다.', native: "It's a cozy little spot.", keywords: ['cozy'] },
  { id: 291, situation: '업무에 갇힘', ko: '지금 회사에서 꼼짝 못 하고 있어.', native: "I'm stuck at work.", keywords: ['stuck', 'work'] },
  { id: 292, situation: '연락 시점 확인', ko: '언제쯤 연락 주실 거라고 보면 될까요?', native: 'When can I expect to hear from you?', keywords: ['expect', 'hear'] },
  { id: 293, situation: '잠깐 시간 확인', ko: '지금 잠깐 시간 괜찮아?', native: 'Do you have a minute?', keywords: ['have', 'minute'] },
  { id: 294, situation: '끝나자마자 연락', ko: '끝나자마자 바로 전화할게.', native: "I'll call you the minute I'm done.", keywords: ['minute'] },
  { id: 295, situation: '사전 준비 칭찬', ko: '미리 철저히 준비해 왔구나!', native: 'You did your homework!', keywords: ['homework'] },
  { id: 296, situation: '여러 일 병행', ko: '여러 가지 일도 척척 잘 해낼 수 있어.', native: 'I can juggle everything.', keywords: ['juggle'] },
  { id: 297, situation: '열광 / 어이없음', ko: '나 요즘 운동에 푹 빠졌어.', native: "I'm nuts about working out.", keywords: ['nuts'] },
  { id: 298, situation: '이번만 넘어가 줌', ko: '이번엔 그냥 눈감고 넘어가 줄게.', native: "I'll let you off the hook this time.", keywords: ['off', 'hook'] },
  { id: 299, situation: '막판 변수', ko: '막판에 갑자기 일이 생겼어.', native: 'Something came up at the last minute.', keywords: ['last', 'minute'] },
  { id: 300, situation: '결정 권한 / 판단', ko: '그건 내가 결정할 영역이 아니야.', native: "It's not my call.", keywords: ['not', 'my', 'call'] }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('practice'); // 'practice' | 'saved' | 'manage'
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [result, setResult] = useState(null);

  // 사용자가 추가한 문장 목록
  const [customSentences, setCustomSentences] = useState(() => {
    const saved = localStorage.getItem('bungeoppangvoka_custom_sentences');
    return saved ? JSON.parse(saved) : [];
  });

  // 내 문장 노트 목록
  const [savedList, setSavedList] = useState(() => {
    const saved = localStorage.getItem('bungeoppangvoka_saved');
    return saved ? JSON.parse(saved) : [];
  });

  // 새 문장 추가 폼 상태
  const [situationInput, setSituationInput] = useState('');
  const [koInput, setKoInput] = useState('');
  const [nativeInput, setNativeInput] = useState('');
  const [keywordsInput, setKeywordsInput] = useState('');

  useEffect(() => {
    localStorage.setItem('bungeoppangvoka_saved', JSON.stringify(savedList));
  }, [savedList]);

  useEffect(() => {
    localStorage.setItem('bungeoppangvoka_custom_sentences', JSON.stringify(customSentences));
  }, [customSentences]);

  // 기본 문장 + 내가 추가한 문장 합치기
  const allSentences = useMemo(
    () => [...DEFAULT_SENTENCES, ...customSentences],
    [customSentences]
  );

  const safeIndex = allSentences.length > 0 ? currentIndex % allSentences.length : 0;
  const currentSentence = allSentences[safeIndex];

const speakEnglish = (text) => {
  if (!('speechSynthesis' in window)) {
    alert('이 브라우저는 음성 읽기를 지원하지 않습니다.');
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.95;

  const voices = window.speechSynthesis.getVoices();
  const enVoice =
    voices.find((v) => v.lang === 'en-US') ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));

  if (enVoice) {
    utterance.voice = enVoice;
  }

  setTimeout(() => {
    window.speechSynthesis.speak(utterance);
  }, 50);
};

  const evaluateSpeech = (transcript) => {
    const cleanUser = transcript.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
    const cleanTarget = currentSentence.native.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();

    if (cleanUser === cleanTarget) {
      setResult({
        score: 100,
        isPass: true,
        native: currentSentence.native,
      });
      speakEnglish(currentSentence.native);
      return;
    }

    const userWords = cleanUser.split(/\s+/).filter(Boolean);
    const targetWords = cleanTarget.split(/\s+/).filter(Boolean);

    const matchedKeywords = currentSentence.keywords.filter((kw) => cleanUser.includes(kw));
    const matchedTargetWords = targetWords.filter((w) => userWords.includes(w));

    const keywordRatio = matchedKeywords.length / Math.max(1, currentSentence.keywords.length);
    const wordRatio = matchedTargetWords.length / Math.max(1, targetWords.length);

    let score = Math.round((keywordRatio * 0.5 + wordRatio * 0.5) * 100);
    if (score > 100) score = 100;
    if (userWords.length >= 3 && matchedKeywords.length >= 2 && score < 65) {
      score = 68;
    }

    const isPass = score >= 60;

    setResult({
      score,
      isPass,
      native: currentSentence.native,
    });

    speakEnglish(currentSentence.native);
  };

  const handleStartListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('크롬(Chrome)이나 엣지(Edge) 브라우저를 사용해 주세요!');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setIsRecording(true);
    setSpokenText('');
    setResult(null);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSpokenText(transcript);
      evaluateSpeech(transcript);
    };

    recognition.onerror = () => {
      setIsRecording(false);
      alert('음성이 잘 안 들렸어요. 마이크 권한을 확인하고 다시 말씀해 주세요!');
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  const handleSaveSentence = () => {
    const alreadyExists = savedList.some((item) => item.native === currentSentence.native);
    if (alreadyExists) return;

    const newEntry = {
      id: Date.now(),
      ko: currentSentence.ko,
      native: currentSentence.native,
    };
    setSavedList((prev) => [...prev, newEntry]);
  };

  // 내 문장 노트에서 삭제
  const handleDeleteSaved = (id) => {
    setSavedList((prev) => prev.filter((item) => item.id !== id));
  };

  // 말하지 않고 앞/뒤로 이동
  const handlePrev = () => {
    setResult(null);
    setSpokenText('');
    setCurrentIndex((prev) => (prev - 1 + allSentences.length) % allSentences.length);
  };

  const handleNext = () => {
    setResult(null);
    setSpokenText('');
    setCurrentIndex((prev) => (prev + 1) % allSentences.length);
  };

  // 문장 관리 화면에서 새 문장 추가
  const handleAddSentence = (e) => {
    e.preventDefault();
    if (!koInput.trim() || !nativeInput.trim()) {
      alert('한국어 문장과 원어민 영어 문장을 입력해 주세요!');
      return;
    }

    const parsedKeywords = keywordsInput
      .split(',')
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);

    const fallbackKeywords = nativeInput
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 2);

    const newSentence = {
      id: `custom-${Date.now()}`,
      situation: situationInput.trim() || '나만의 실전 문장',
      ko: koInput.trim(),
      native: nativeInput.trim(),
      keywords: parsedKeywords.length > 0 ? parsedKeywords : fallbackKeywords,
      isCustom: true,
    };

    setCustomSentences((prev) => [...prev, newSentence]);
    setSituationInput('');
    setKoInput('');
    setNativeInput('');
    setKeywordsInput('');
  };

  // 내가 추가한 문장 삭제
  const handleDeleteCustomSentence = (id) => {
    setCustomSentences((prev) => prev.filter((item) => item.id !== id));
    setCurrentIndex(0);
  };

  const isCurrentSaved = savedList.some((item) => item.native === currentSentence.native);

return (
    <div className="app-container">
      <header className="header">
        <div className="header-top">
          <div className="app-title" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <div className="mascot-avatar">🥐</div>
            <span>붕어빵보카</span>
          </div>
          <div className="progress-badge">
            {safeIndex + 1} / {allSentences.length}문장
          </div>
        </div>
        <div className="nav-tabs">
          <button
            className={`tab-btn ${activeTab === 'practice' ? 'active' : ''}`}
            onClick={() => setActiveTab('practice')}
          >
            말하기 연습
          </button>
          <button
            className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            노트 ({savedList.length})
          </button>
          <button
            className={`tab-btn ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            문장 추가 ({allSentences.length})
          </button>
        </div>
      </header>

      {/* 탭 1: 말하기 연습 */}
      {activeTab === 'practice' && (
        <main className="main-content">
          <div className="mascot-card">
            <div className="mascot-avatar">
<div className="mascot-avatar">🥐</div>
</div>
            <div className="mascot-bubble">
              {!result
                ? '뜻만 통하면 OK! 편하게 말해봐요.'
                : result.isPass
                ? '좋아요! 원어민 표현도 입에 붙여볼까요?'
                : '핵심 단어 위주로 다시 말해볼까요?'}
            </div>
          </div>

          <div className="quiz-card">
            <span className="situation-tag">
              📍 {currentSentence.situation}
              {currentSentence.isCustom && <span className="custom-badge">내 문장</span>}
            </span>
            <p className="korean-prompt">"{currentSentence.ko}"</p>
          </div>

          {/* 말하지 않고 앞뒤로 넘기는 버튼 */}
          <div className="nav-arrow-row">
            <button className="arrow-btn" onClick={handlePrev}>
              ◀ 이전 문장
            </button>
            <button className="arrow-btn" onClick={handleNext}>
              다음 문장 ▶
            </button>
          </div>

          <button
            className={`mic-btn ${isRecording ? 'recording' : ''}`}
            onClick={handleStartListening}
            disabled={isRecording}
          >
            {isRecording ? '🎙️ 듣고 있어요... 영어로 말씀하세요!' : '🎤 눌러서 영어로 말하기'}
          </button>

          {result && (
            <div className="result-card">
              <div className="score-row">
                <span className={result.isPass ? 'pass-badge' : 'retry-badge'}>
                  {result.isPass ? '🎉 뜻 통함 PASS!' : '💡 조금 아쉬워요'}
                </span>
                <span className="score-text">{result.score}점</span>
              </div>

              <div className="spoken-box">
                내가 말한 문장
                <strong>"{spokenText}"</strong>
              </div>

              <div className="native-box">
                <div className="native-label">
                  <span>✨ 원어민이 쓰는 추천 한 문장</span>
                  <button
                    onClick={() => speakEnglish(result.native)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      fontSize: '15px',
                    }}
                    title="다시 듣기"
                  >
                    🔊
                  </button>
                </div>
                <div className="native-sentence">{result.native}</div>
              </div>

              <div className="action-row">
                <button
                  className={`sub-btn btn-save ${isCurrentSaved ? 'saved' : ''}`}
                  onClick={handleSaveSentence}
                >
                  {isCurrentSaved ? '✓ 노트에 저장됨' : '📥 이 문장 저장'}
                </button>
                <button className="sub-btn btn-next" onClick={handleNext}>
                  다음 문장 ➔
                </button>
              </div>
            </div>
          )}
        </main>
      )}

      {/* 탭 2: 내 문장 노트 (발음 듣기 + 삭제) */}
      {activeTab === 'saved' && (
        <main className="main-content">
          {savedList.length === 0 ? (
            <div className="empty-state">
              아직 저장된 문장이 없어요!<br />
              말하기 연습에서 마음에 드는 원어민 문장을 저장해 보세요.
            </div>
          ) : (
            <div className="saved-list">
              {savedList.map((item, idx) => (
                <div key={item.id} className="saved-item">
                  <div className="item-number">{idx + 1}</div>
                  <div className="item-content">
                    <div className="item-en">{item.native}</div>
                    <div className="item-ko">{item.ko}</div>
                  </div>
                  <div className="item-actions">
                    <button
                      className="speak-mini-btn"
                      onClick={() => speakEnglish(item.native)}
                      title="발음 듣기"
                    >
                      🔊
                    </button>
                    <button
                      className="delete-mini-btn"
                      onClick={() => handleDeleteSaved(item.id)}
                      title="삭제"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      )}

      {/* 탭 3: 문장 추가 및 관리 페이지 */}
      {activeTab === 'manage' && (
        <main className="main-content">
          <form className="manager-card" onSubmit={handleAddSentence}>
       <div className="manager-title">✍️ 내 일상 문장 추가하기</div>
            <div className="manager-desc">
              일상이나 주변에서 실제로 쓰던 말을 기록해 두고, <br />
              내 말처럼 반복해서 연습해 보세요.
            </div>

            <div className="form-group">
              <label className="form-label">상황 태그 (선택)</label>
              <input
                type="text"
                className="form-input"
                placeholder="예: 배달/이동 중, 친구랑 수다"
                value={situationInput}
                onChange={(e) => setSituationInput(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">한국어 문장 *</label>
              <input
                type="text"
                className="form-input"
                placeholder="예: 지금 출발했어, 15분쯤 걸릴 듯."
                value={koInput}
                onChange={(e) => setKoInput(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">원어민 추천 영어 문장 *</label>
              <input
                type="text"
                className="form-input"
                placeholder="예: I just left, it'll take about 15 minutes."
                value={nativeInput}
                onChange={(e) => setNativeInput(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">핵심 키워드 (쉼표로 구분, 선택)</label>
              <input
                type="text"
                className="form-input"
                placeholder="예: left, take, 15, minutes"
                value={keywordsInput}
                onChange={(e) => setKeywordsInput(e.target.value)}
              />
            </div>

            <button type="submit" className="add-submit-btn">
              + 문장 목록에 추가
            </button>
          </form>

          <div className="manage-list-title">
            내가 추가한 문장 ({customSentences.length}개)
          </div>

          {customSentences.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px 12px' }}>
              아직 직접 추가한 문장이 없어요. 위 입력칸에서 편하게 추가해 보세요!
            </div>
          ) : (
            <div className="saved-list">
              {customSentences.map((item, idx) => (
                <div key={item.id} className="saved-item">
                  <div className="item-number">{idx + 1}</div>
                  <div className="item-content">
                    <div className="item-en">{item.native}</div>
                    <div className="item-ko">
                      [{item.situation}] {item.ko}
                    </div>
                  </div>
                  <div className="item-actions">
                    <button
                      className="speak-mini-btn"
                      onClick={() => speakEnglish(item.native)}
                      title="발음 듣기"
                    >
                      🔊
                    </button>
                    <button
                      className="delete-mini-btn"
                      onClick={() => handleDeleteCustomSentence(item.id)}
                      title="삭제"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      )}
    </div>
  );
}