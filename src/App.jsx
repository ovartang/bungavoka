import { useState, useEffect, useMemo } from 'react';

const DEFAULT_SENTENCES = [
  // [청크 1] I'm kind of swamped with ~ (~ 때문에 정신없이 바빠)
  { id: 1, situation: '업무·일정', ko: '이번 주에 할 일이 쌓여서 정신없이 바빠.', native: "I'm kind of swamped with work this week.", keywords: ['swamped', 'work', 'week'], isCustom: false },
  { id: 2, situation: '업무·일정', ko: '밀린 일 처리하느라 지금 진짜 정신없어.', native: "I'm kind of swamped catching up on things right now.", keywords: ['swamped', 'catching', 'things'], isCustom: false },
  { id: 3, situation: '약속 거절', ko: '이번 주말엔 개인적인 용무가 겹쳐서 좀 바쁠 것 같아.', native: "I'm kind of swamped with personal stuff this weekend.", keywords: ['swamped', 'personal', 'stuff', 'weekend'], isCustom: false },
  { id: 4, situation: '업무·일정', ko: '오늘 마감일이라 하루 종일 꼼짝 못 할 것 같아.', native: "I'm kind of swamped with deadlines all day today.", keywords: ['swamped', 'deadlines', 'today'], isCustom: false },
  { id: 5, situation: '대화 양해', ko: '요즘 이사 준비 때문에 정신이 하나도 없어.', native: "I'm kind of swamped getting ready for my move lately.", keywords: ['swamped', 'ready', 'move'], isCustom: false },

  // [청크 2] It completely slipped my mind ~ (~를 완전히 깜빡했어)
  { id: 6, situation: '실수·사과', ko: '아 미안, 답장한다는 걸 완전히 깜빡했네.', native: 'Sorry, it completely slipped my mind to text you back.', keywords: ['slipped', 'mind', 'text', 'back'], isCustom: false },
  { id: 7, situation: '실수·사과', ko: '오늘 회의 시간 바뀐 걸 머릿속에서 싹 잊고 있었어.', native: 'It completely slipped my mind that the meeting got moved.', keywords: ['slipped', 'mind', 'meeting', 'moved'], isCustom: false },
  { id: 8, situation: '일상 실수', ko: '우산 챙겨 나온다는 걸 완전히 깜빡했네.', native: 'It completely slipped my mind to grab an umbrella.', keywords: ['slipped', 'mind', 'grab', 'umbrella'], isCustom: false },
  { id: 9, situation: '실수·사과', ko: '그 사람 생일이라는 걸 까맣게 잊고 있었어.', native: "It completely slipped my mind that it's his birthday today.", keywords: ['slipped', 'mind', 'birthday'], isCustom: false },
  { id: 10, situation: '업무 실수', ko: '첨부파일 넣는다는 걸 완전히 잊어버렸네요.', native: 'It completely slipped my mind to attach the file.', keywords: ['slipped', 'mind', 'attach', 'file'], isCustom: false },

  // [청크 3] Let me ~ and get back to you (내가 ~해보고 다시 연락줄게)
  { id: 11, situation: '일정 조율', ko: '내 일정 한번 확인해 보고 다시 연락줄게.', native: 'Let me check my schedule and get back to you.', keywords: ['check', 'schedule', 'back'], isCustom: false },
  { id: 12, situation: '결정 보류', ko: '조금만 더 생각해 보고 다시 알려줄게.', native: 'Let me think it over and get back to you.', keywords: ['think', 'over', 'back'], isCustom: false },
  { id: 13, situation: '의견 조율', ko: '다른 사람들한테도 물어보고 다시 연락드릴게요.', native: 'Let me ask around and get back to you.', keywords: ['ask', 'around', 'back'], isCustom: false },
  { id: 14, situation: '업무 응대', ko: '자세한 내용 파악해 보고 바로 회신드릴게요.', native: 'Let me look into the details and get back to you.', keywords: ['look', 'details', 'back'], isCustom: false },
  { id: 15, situation: '비용·예산', ko: '계산 한번 두드려 보고 다시 얘기해 줄게.', native: 'Let me run the numbers and get back to you.', keywords: ['run', 'numbers', 'back'], isCustom: false },

  // [청크 4] I'm running ~ behind / late (~정도 늦고 있어)
  { id: 16, situation: '지각 연락', ko: '차가 너무 막혀서 15분 정도 늦을 것 같아.', native: "I'm running about 15 minutes behind because of traffic.", keywords: ['running', '15', 'minutes', 'behind', 'traffic'], isCustom: false },
  { id: 17, situation: '지각 연락', ko: '방금 출발해서 조금 늦을 것 같아, 먼저 들어가 있어.', native: "I'm running a little late, so go ahead without me.", keywords: ['running', 'late', 'ahead'], isCustom: false },
  { id: 18, situation: '업무 지연', ko: '예상보다 일이 길어져서 일정이 조금 밀리고 있어.', native: "I'm running a bit behind schedule today.", keywords: ['running', 'behind', 'schedule'], isCustom: false },
  { id: 19, situation: '지각 연락', ko: '지하철을 놓쳐서 10분쯤 늦을 것 같아 미안해.', native: "Sorry, I missed my train so I'm running 10 minutes late.", keywords: ['missed', 'train', 'running', 'late'], isCustom: false },
  { id: 20, situation: '지각 연락', ko: '거의 다 왔는데 주차할 데 찾느라 5분만 늦을게.', native: "I'm almost there, just running five minutes behind looking for parking.", keywords: ['almost', 'running', 'minutes', 'parking'], isCustom: false },

  // [청크 5] I'm up for ~ / I'm down for ~ (~하는 거 완전 좋지 / 콜이야)
  { id: 21, situation: '메뉴 선택', ko: '난 아무거나 다 좋아, 네가 먹고 싶은 걸로 하자.', native: "I'm up for anything, whatever you're craving.", keywords: ['up', 'anything', 'whatever', 'craving'], isCustom: false },
  { id: 22, situation: '약속 제안', ko: '저녁 먹고 가볍게 한잔하는 거 난 완전 좋지.', native: "I'm totally down for grabbing a drink after dinner.", keywords: ['down', 'grabbing', 'drink', 'dinner'], isCustom: false },
  { id: 23, situation: '주말 계획', ko: '주말에 근교로 드라이브 가는 거 너무 좋지.', native: "I'm definitely up for a weekend road trip.", keywords: ['up', 'weekend', 'road', 'trip'], isCustom: false },
  { id: 24, situation: '새로운 시도', ko: '새로 생긴 그 식당 가보는 거 난 찬성이야.', native: "I'm down to try out that new place.", keywords: ['down', 'try', 'new', 'place'], isCustom: false },
  { id: 25, situation: '휴식 제안', ko: '잠깐 바람 쐬러 나가는 거 완전 좋지.', native: "I'm always up for getting some fresh air.", keywords: ['up', 'fresh', 'air'], isCustom: false },

  // [청크 6] I'm not really in the mood for ~ (~할 기분이 아니야)
  { id: 26, situation: '거절·취향', ko: '오늘은 왠지 매운 음식은 별로 안 당기네.', native: "I'm not really in the mood for spicy food today.", keywords: ['not', 'mood', 'spicy', 'food'], isCustom: false },
  { id: 27, situation: '약속 거절', ko: '오늘따라 사람 많은 데 갈 기분이 아니야.', native: "I'm not really in the mood for a crowded place tonight.", keywords: ['not', 'mood', 'crowded', 'place'], isCustom: false },
  { id: 28, situation: '컨디션', ko: '지금은 진지한 얘기 나눌 기분이 좀 아니야.', native: "I'm not really in the mood for a serious talk right now.", keywords: ['not', 'mood', 'serious', 'talk'], isCustom: false },
  { id: 29, situation: '일상·휴식', ko: '오늘은 요리할 기분이 아니라서 그냥 시켜 먹으려고.', native: "I'm not really in the mood to cook, so let's order in.", keywords: ['not', 'mood', 'cook', 'order'], isCustom: false },
  { id: 30, situation: '영화·여가', ko: '무거운 영화 말고 그냥 가볍게 웃을 수 있는 게 보고 싶어.', native: "I'm not really in the mood for anything too heavy.", keywords: ['not', 'mood', 'anything', 'heavy'], isCustom: false },

  // [청크 7] It turns out (that) ~ (알고 보니 ~하더라)
  { id: 31, situation: '뜻밖의 사실', ko: '알고 보니 우리가 같은 동네에 살고 있더라.', native: 'It turns out we actually live in the same neighborhood.', keywords: ['turns', 'out', 'live', 'same', 'neighborhood'], isCustom: false },
  { id: 32, situation: '문제 해결', ko: '알고 보니 그냥 케이블이 헐거웠던 거더라.', native: 'It turns out the cable was just loose.', keywords: ['turns', 'out', 'cable', 'loose'], isCustom: false },
  { id: 33, situation: '오해 풀림', ko: '알고 보니 내 걱정이 기우였더라고.', native: 'It turns out I was worrying for nothing.', keywords: ['turns', 'out', 'worrying', 'nothing'], isCustom: false },
  { id: 34, situation: '사람 관계', ko: '알고 보니 그 사람도 내 친구를 알고 있더라.', native: 'It turns out he knows my friend from college.', keywords: ['turns', 'out', 'knows', 'friend'], isCustom: false },
  { id: 35, situation: '일정 변경', ko: '알고 보니 오늘 그 가게 휴무일이더라.', native: 'It turns out the place is closed on Mondays.', keywords: ['turns', 'out', 'place', 'closed'], isCustom: false },

  // [청크 8] I'm having a hard time ~ing (~하는 데 애를 먹고 있어 / 힘들어)
  { id: 36, situation: '고충 토로', ko: '요즘 잠을 제대로 못 자서 컨디션 조절이 힘드네.', native: "I'm having a hard time sleeping well lately.", keywords: ['having', 'hard', 'time', 'sleeping'], isCustom: false },
  { id: 37, situation: '업무·집중', ko: '주변이 너무 시끄러워서 일에 집중하기가 힘드네.', native: "I'm having a hard time focusing with all this noise.", keywords: ['having', 'hard', 'time', 'focusing', 'noise'], isCustom: false },
  { id: 38, situation: '의사 결정', ko: '둘 다 좋아 보여서 하나를 고르기가 힘드네.', native: "I'm having a hard time deciding between the two.", keywords: ['having', 'hard', 'time', 'deciding'], isCustom: false },
  { id: 39, situation: '이해·소통', ko: '그 사람이 왜 그렇게 반응했는지 솔직히 이해가 안 가.', native: "I'm having a hard time understanding why he reacted like that.", keywords: ['having', 'hard', 'time', 'understanding', 'reacted'], isCustom: false },
  { id: 40, situation: '영어 공부', ko: '원어민들이 빠르게 말할 때 따라잡기가 쉽지 않네.', native: "I'm having a hard time keeping up when they speak fast.", keywords: ['having', 'hard', 'time', 'keeping', 'fast'], isCustom: false },

  // [청크 9] That makes total sense / It makes sense to ~ (완전 이해돼 / ~하는 게 말이 되네)
  { id: 41, situation: '깊은 공감', ko: '네 설명을 듣고 나니까 이제야 앞뒤가 딱 맞네.', native: 'That makes total sense now that you explain it.', keywords: ['makes', 'total', 'sense', 'explain'], isCustom: false },
  { id: 42, situation: '판단·조언', ko: '지금 당장은 무리하지 않는 게 합리적이지.', native: 'It makes sense not to push yourself too hard right now.', keywords: ['makes', 'sense', 'push', 'hard'], isCustom: false },
  { id: 43, situation: '납득·동의', ko: '그렇게 생각할 만도 하지, 충분히 이해가 가.', native: 'That makes complete sense, I get where you are coming from.', keywords: ['makes', 'sense', 'get', 'coming'], isCustom: false },
  { id: 44, situation: '일정 조율', ko: '출퇴근 시간 피해서 만나는 게 훨씬 낫겠다.', native: 'It makes sense to meet up after rush hour.', keywords: ['makes', 'sense', 'meet', 'rush', 'hour'], isCustom: false },
  { id: 45, situation: '쇼핑·소비', ko: '조금 더 보태서 좋은 걸로 사는 게 이득이지.', native: 'It makes sense to spend a little more for better quality.', keywords: ['makes', 'sense', 'spend', 'quality'], isCustom: false },

  // [청크 10] I didn't mean to ~ (일부러 ~하려던 건 아니었어)
  { id: 46, situation: '사과·해명', ko: '기분 나쁘게 하려던 건 아니었어, 오해하지 마.', native: "I didn't mean to offend you, don't take it the wrong way.", keywords: ['didnt', 'mean', 'offend', 'wrong', 'way'], isCustom: false },
  { id: 47, situation: '사과·해명', ko: '말 허리를 자르려던 건 아니었는데 미안해.', native: "Sorry, I didn't mean to cut you off.", keywords: ['didnt', 'mean', 'cut', 'off'], isCustom: false },
  { id: 48, situation: '실수 해명', ko: '이렇게 오래 걸리게 하려던 건 아니었어.', native: "I didn't mean to keep you waiting this long.", keywords: ['didnt', 'mean', 'keep', 'waiting'], isCustom: false },
  { id: 49, situation: '부담 덜어주기', ko: '너한테 부담을 주려던 의도는 전혀 아니었어.', native: "I didn't mean to put any pressure on you.", keywords: ['didnt', 'mean', 'put', 'pressure'], isCustom: false },
  { id: 50, situation: '실수 해명', ko: '비밀을 누설하려던 건 아니었는데 입이 헛나왔네.', native: "I didn't mean to spoil the surprise.", keywords: ['didnt', 'mean', 'spoil', 'surprise'], isCustom: false },

  // [청크 11] I'm not sure if ~ / whether ~ (~인지 잘 모르겠어)
  { id: 51, situation: '일정 불확실', ko: '이번 주 금요일에 시간을 낼 수 있을지 아직 확실치 않아.', native: "I'm not sure if I can make it this Friday.", keywords: ['not', 'sure', 'make', 'friday'], isCustom: false },
  { id: 52, situation: '판단 유보', ko: '지금 당장 결정하는 게 맞는 건지 잘 모르겠네.', native: "I'm not sure if it's the right call right now.", keywords: ['not', 'sure', 'right', 'call'], isCustom: false },
  { id: 53, situation: '정보 확인', ko: '그 가게가 지금도 영업 중인지 확실하지 않네.', native: "I'm not sure if that place is still open.", keywords: ['not', 'sure', 'place', 'open'], isCustom: false },
  { id: 54, situation: '상대 의중', ko: '그 사람이 내 메시지를 제대로 확인했는지 모르겠어.', native: "I'm not sure if he even saw my message.", keywords: ['not', 'sure', 'saw', 'message'], isCustom: false },
  { id: 55, situation: '상황 파악', ko: '우리가 지금 제대로 된 방향으로 가고 있는지 모르겠네.', native: "I'm not sure if we're heading in the right direction.", keywords: ['not', 'sure', 'heading', 'direction'], isCustom: false },

  // [청크 12] I might as well ~ (이왕 이렇게 된 거 차라리 ~하는 게 낫겠어)
  { id: 56, situation: '차선책 선택', ko: '이왕 여기까지 온 거 근처 카페라도 들렀다 가자.', native: 'I might as well grab a coffee while I am in the area.', keywords: ['might', 'well', 'grab', 'coffee'], isCustom: false },
  { id: 57, situation: '체념·결단', ko: '어차피 잠도 다 깼는데 일찍 하루를 시작해야겠다.', native: 'I might as well get an early start since I am already awake.', keywords: ['might', 'well', 'early', 'start'], isCustom: false },
  { id: 58, situation: '일상 판단', ko: '택시 잡기도 힘든데 그냥 걸어가는 게 낫겠어.', native: 'I might as well just walk since it is impossible to get a cab.', keywords: ['might', 'well', 'walk', 'cab'], isCustom: false },
  { id: 59, situation: '업무 정리', ko: '내일로 미루느니 지금 마저 끝내놓는 게 낫겠어.', native: 'I might as well finish this up now instead of leaving it for tomorrow.', keywords: ['might', 'well', 'finish', 'tomorrow'], isCustom: false },
  { id: 60, situation: '쇼핑·소비', ko: '배송비 내느니 하나 더 담아서 무료배송 받는 게 낫겠다.', native: 'I might as well add one more item to get free shipping.', keywords: ['might', 'well', 'free', 'shipping'], isCustom: false },

  // [청크 13] Can you do me a favor and ~? (부탁 하나만 들어줄래? ~해 줄 수 있어?)
  { id: 61, situation: '부탁하기', ko: '부탁 하나만 해도 될까? 이 짐 잠깐만 봐줄 수 있어?', native: 'Can you do me a favor and keep an eye on my bag for a second?', keywords: ['favor', 'keep', 'eye', 'bag'], isCustom: false },
  { id: 62, situation: '업무 부탁', ko: '혹시 시간 될 때 이 내용 한 번만 검토해 줄 수 있어?', native: 'Can you do me a favor and look this over when you get a chance?', keywords: ['favor', 'look', 'over', 'chance'], isCustom: false },
  { id: 63, situation: '연락 부탁', ko: '도착하면 나한테 문자 한 통만 넣어줄래?', native: 'Can you do me a favor and shoot me a text when you get there?', keywords: ['favor', 'shoot', 'text', 'there'], isCustom: false },
  { id: 64, situation: '일상 부탁', ko: '나가는 길에 이 택배 좀 같이 내다 줄 수 있어?', native: 'Can you do me a favor and drop this package off on your way out?', keywords: ['favor', 'drop', 'package', 'way'], isCustom: false },
  { id: 65, situation: '비밀 유지', ko: '이 얘기는 우리 둘만 아는 걸로 해줄 수 있어?', native: 'Can you do me a favor and keep this between us?', keywords: ['favor', 'keep', 'between', 'us'], isCustom: false },

  // [청크 14] I was wondering if ~ (혹시 ~할 수 있을지 궁금해서요 / 여쭤보려고요)
  { id: 66, situation: '정중한 요청', ko: '혹시 오늘 조금 일찍 퇴근해도 될지 여쭤보려고요.', native: 'I was wondering if I could leave a little early today.', keywords: ['wondering', 'could', 'leave', 'early'], isCustom: false },
  { id: 67, situation: '예약·문의', ko: '혹시 창가 쪽 자리로 변경할 수 있을지 궁금해서요.', native: 'I was wondering if we could switch to a table by the window.', keywords: ['wondering', 'switch', 'table', 'window'], isCustom: false },
  { id: 68, situation: '일정 조율', ko: '혹시 다음 주 화요일에도 시간이 괜찮으신지 여쭤보려고요.', native: 'I was wondering if next Tuesday works for you as well.', keywords: ['wondering', 'tuesday', 'works', 'you'], isCustom: false },
  { id: 69, situation: '추천 요청', ko: '혹시 이 근처에 조용히 얘기할 만한 곳 아시는 데 있나요?', native: 'I was wondering if you know any quiet spots around here.', keywords: ['wondering', 'know', 'quiet', 'spots'], isCustom: false },
  { id: 70, situation: '안부·확인', ko: '혹시 어제 보낸 메일 받아보셨는지 확인차 연락드렸어요.', native: 'I was wondering if you got a chance to see my email from yesterday.', keywords: ['wondering', 'chance', 'email', 'yesterday'], isCustom: false },

  // [청크 15] Now that I think about it, ~ (그러고 보니 / 다시 생각해 보니까 ~)
  { id: 71, situation: '문득 깨달음', ko: '그러고 보니 오늘 아침부터 물 한 모금도 못 마셨네.', native: "Now that I think about it, I haven't had a sip of water all morning.", keywords: ['think', 'about', 'sip', 'water'], isCustom: false },
  { id: 72, situation: '기억 회상', ko: '다시 생각해 보니까 예전에 그 사람 어디서 본 것 같아.', native: 'Now that I think about it, I feel like I have seen him before.', keywords: ['think', 'about', 'seen', 'before'], isCustom: false },
  { id: 73, situation: '의견 수정', ko: '그러고 보니 네 말이 맞네, 그 부분은 내가 미처 생각 못 했어.', native: 'Now that I think about it, you have a good point there.', keywords: ['think', 'about', 'good', 'point'], isCustom: false },
  { id: 74, situation: '상황 분석', ko: '돌이켜 생각해 보니 그때 신호가 이미 있었더라고.', native: 'Now that I think about it, the signs were already there.', keywords: ['think', 'about', 'signs', 'already'], isCustom: false },
  { id: 75, situation: '일상 깨달음', ko: '그러고 보니 우리 둘이 단둘이 밥 먹는 건 진짜 오랜만이다.', native: 'Now that I think about it, it has been ages since we grabbed a meal together.', keywords: ['think', 'about', 'ages', 'meal'], isCustom: false },

  // [청크 16] I'm trying to ~ (~하려고 노력 중이야 / ~하는 중이야)
  { id: 76, situation: '습관·건강', ko: '요즘 카페인 좀 줄여보려고 노력 중이야.', native: "I'm trying to cut back on caffeine these days.", keywords: ['trying', 'cut', 'back', 'caffeine'], isCustom: false },
  { id: 77, situation: '일정 조율', ko: '이번 주 안으로 밀린 일들을 다 마무리하려고 애쓰는 중이야.', native: "I'm trying to wrap everything up by the end of this week.", keywords: ['trying', 'wrap', 'everything', 'week'], isCustom: false },
  { id: 78, situation: '문제 해결', ko: '지금 무슨 일이 어떻게 돌아가는지 파악하려는 중이야.', native: "I'm trying to figure out what is going on right now.", keywords: ['trying', 'figure', 'out', 'going'], isCustom: false },
  { id: 79, situation: '자기계발', ko: '매일 조금씩이라도 영어로 말하는 습관을 들이려고 하고 있어.', native: "I'm trying to get into the habit of speaking English every day.", keywords: ['trying', 'habit', 'speaking', 'english'], isCustom: false },
  { id: 80, situation: '소비 습관', ko: '요즘 충동구매 좀 줄이고 돈을 아껴 쓰려고 노력 중이야.', native: "I'm trying to be more mindful of my spending lately.", keywords: ['trying', 'mindful', 'spending', 'lately'], isCustom: false },

  // [청크 17] You don't have to ~ (굳이 ~할 필요는 없어)
  { id: 81, situation: '배려·거절', ko: '굳이 일부러 데리러 나올 필요 없어, 나 혼자 갈 수 있어.', native: "You don't have to go out of your way to pick me up.", keywords: ['dont', 'have', 'way', 'pick'], isCustom: false },
  { id: 82, situation: '부담 덜어주기', ko: '지금 당장 대답 안 해도 되니까 천천히 생각해 봐.', native: "You don't have to give me an answer right away.", keywords: ['dont', 'have', 'answer', 'right'], isCustom: false },
  { id: 83, situation: '사과 받아주기', ko: '네 탓이 아니니까 미안해할 필요 전혀 없어.', native: "You don't have to apologize, it wasn't your fault.", keywords: ['dont', 'have', 'apologize', 'fault'], isCustom: false },
  { id: 84, situation: '일상 배려', ko: '굳이 다 챙겨 오지 않아도 돼, 거기 다 준비돼 있어.', native: "You don't have to bring anything, everything is already set.", keywords: ['dont', 'have', 'bring', 'anything'], isCustom: false },
  { id: 85, situation: '눈치 보지 말기', ko: '억지로 괜찮은 척하지 않아도 돼, 편하게 얘기해.', native: "You don't have to pretend everything is fine.", keywords: ['dont', 'have', 'pretend', 'fine'], isCustom: false },

  // [청크 18] No wonder ~ (어쩐지 ~하더라 / ~한 게 당연하네)
  { id: 86, situation: '납득·리액션', ko: '어쩐지 오늘 하루 종일 피곤해 보이더라니.', native: 'No wonder you looked so exhausted all day.', keywords: ['no', 'wonder', 'looked', 'exhausted'], isCustom: false },
  { id: 87, situation: '원인 파악', ko: '어쩐지 인터넷이 아까부터 계속 끊기더라.', native: 'No wonder the internet kept cutting out earlier.', keywords: ['no', 'wonder', 'internet', 'cutting'], isCustom: false },
  { id: 88, situation: '맛집·인기', ko: '어쩐지 평일 낮인데도 줄이 그렇게 길더라.', native: 'No wonder there was such a long line even on a weekday.', keywords: ['no', 'wonder', 'long', 'line'], isCustom: false },
  { id: 89, situation: '일상 리액션', ko: '어쩐지 어제부터 연락이 통 안 되더라니 바빴구나.', native: 'No wonder I could not reach you since yesterday.', keywords: ['no', 'wonder', 'reach', 'yesterday'], isCustom: false },
  { id: 90, situation: '날씨·환경', ko: '어쩐지 창문 열자마자 공기가 유난히 쌀쌀하더라.', native: 'No wonder it felt so chilly when I opened the window.', keywords: ['no', 'wonder', 'chilly', 'window'], isCustom: false },

  // [청크 19] Speaking of ~ (~ 얘기가 나와서 말인데)
  { id: 91, situation: '화제 전환', ko: '주말 얘기가 나와서 말인데, 이번 토요일에 뭐 해?', native: 'Speaking of the weekend, what are you up to this Saturday?', keywords: ['speaking', 'weekend', 'up', 'saturday'], isCustom: false },
  { id: 92, situation: '화제 전환', ko: '커피 얘기가 나와서 말인데, 나 잠깐 한 잔만 사 올게.', native: 'Speaking of coffee, let me go grab a cup real quick.', keywords: ['speaking', 'coffee', 'grab', 'cup'], isCustom: false },
  { id: 93, situation: '화제 전환', ko: '그 친구 얘기가 나와서 말인데, 요즘 어떻게 지낸대?', native: 'Speaking of him, how has he been doing lately?', keywords: ['speaking', 'him', 'doing', 'lately'], isCustom: false },
  { id: 94, situation: '화제 전환', ko: '여행 얘기가 나와서 말인데, 비행기 표는 미리 예매했어?', native: 'Speaking of traveling, did you book your flights yet?', keywords: ['speaking', 'traveling', 'book', 'flights'], isCustom: false },
  { id: 95, situation: '화제 전환', ko: '점심 얘기가 나와서 말인데, 오늘 뭐 먹을지 정했어?', native: 'Speaking of lunch, have you decided what to eat today?', keywords: ['speaking', 'lunch', 'decided', 'eat'], isCustom: false },

  // [청크 20] I'll let you ~ (이만 ~하게 해줄게 / 대화·자리 마무리)
  { id: 96, situation: '대화 마무리', ko: '바쁠 텐데 이만 일 보게 해줄게, 나중에 또 얘기하자.', native: "I'll let you get back to work, talk to you later.", keywords: ['let', 'back', 'work', 'later'], isCustom: false },
  { id: 97, situation: '통화 마무리', ko: '늦었는데 이만 쉬게 해줄게, 푹 자.', native: "I'll let you get some rest, have a good night.", keywords: ['let', 'get', 'rest', 'night'], isCustom: false },
  { id: 98, situation: '상황 공유', ko: '일정 확정되는 대로 바로 알려줄게.', native: "I'll let you know as soon as the schedule is confirmed.", keywords: ['let', 'know', 'soon', 'confirmed'], isCustom: false },
  { id: 99, situation: '선택 위임', ko: '메뉴는 네가 고르게 해줄게, 난 다 괜찮아.', native: "I'll let you pick the place, I'm good with anything.", keywords: ['let', 'pick', 'place', 'anything'], isCustom: false },
  { id: 100, situation: '다음 기약', ko: '오늘 시간 내줘서 고마워, 조심해서 들어가!', native: 'Thanks for making time today, get home safe!', keywords: ['thanks', 'making', 'time', 'home', 'safe'], isCustom: false },

  // [청크 21] It looks like ~ (~인 것 같아 / 보니까 ~하네)
  { id: 101, situation: '날씨·상황', ko: '밖에 보니까 비가 곧 쏟아질 것 같네.', native: 'It looks like it is going to pour any minute.', keywords: ['looks', 'like', 'pour', 'minute'], isCustom: false },
  { id: 102, situation: '상황 파악', ko: '오늘 저녁 약속은 취소해야 할 것 같은데.', native: 'It looks like we might have to cancel tonight.', keywords: ['looks', 'like', 'cancel', 'tonight'], isCustom: false },
  { id: 103, situation: '상대 컨디션', ko: '너 오늘 좀 지쳐 보이는데 괜찮아?', native: 'It looks like you are wiped out today, are you okay?', keywords: ['looks', 'like', 'wiped', 'out', 'today'], isCustom: false },
  { id: 104, situation: '진행 상황', ko: '생각보다 일이 꽤 잘 풀리고 있는 것 같네.', native: 'It looks like things are coming together pretty well.', keywords: ['looks', 'like', 'coming', 'together', 'well'], isCustom: false },
  { id: 105, situation: '일정·예상', ko: '이번 주엔 다 끝내기가 좀 빠듯할 것 같아.', native: 'It looks like it is going to be tight to finish this week.', keywords: ['looks', 'like', 'tight', 'finish', 'week'], isCustom: false },

  // [청크 22] I'm sick and tired of ~ (~에 지긋지긋해 / 질렸어)
  { id: 106, situation: '출퇴근·이동', ko: '매일 아침 꽉 막히는 출근길에 진짜 질렸어.', native: "I'm sick and tired of being stuck in traffic every morning.", keywords: ['sick', 'tired', 'stuck', 'traffic', 'morning'], isCustom: false },
  { id: 107, situation: '날씨·일상', ko: '하루가 멀다 하고 바뀌는 이 변덕스러운 날씨에 지쳤어.', native: "I'm sick and tired of this unpredictable weather.", keywords: ['sick', 'tired', 'unpredictable', 'weather'], isCustom: false },
  { id: 108, situation: '반복 업무', ko: '계속 똑같은 실수 반복하는 거 이제 정말 지겹네.', native: "I'm sick and tired of dealing with the same mistake.", keywords: ['sick', 'tired', 'same', 'mistake'], isCustom: false },
  { id: 109, situation: '기다림·지연', ko: '아무 말 없이 시간 끌고 미루는 거 진짜 질린다.', native: "I'm sick and tired of waiting around for nothing.", keywords: ['sick', 'tired', 'waiting', 'around'], isCustom: false },
  { id: 110, situation: '소음·환경', ko: '밤늦게까지 이어지는 이 소음에 이제 진저리가 나.', native: "I'm sick and tired of all this noise late at night.", keywords: ['sick', 'tired', 'noise', 'night'], isCustom: false },

  // [청크 23] Do you mind if I ~? (~해도 괜찮을까요? / 실례지만 ~)
  { id: 111, situation: '양해 구하기', ko: '잠깐 창문 좀 열어도 괜찮을까요?', native: 'Do you mind if I crack the window open for a bit?', keywords: ['mind', 'crack', 'window', 'open'], isCustom: false },
  { id: 112, situation: '자리·물건', ko: '여기 이 의자 좀 가져다 써도 될까요?', native: 'Do you mind if I grab this chair over here?', keywords: ['mind', 'grab', 'chair'], isCustom: false },
  { id: 113, situation: '대화·흐름', ko: '말 끊어서 미안한데 한 가지만 물어봐도 돼?', native: 'Do you mind if I jump in with a quick question?', keywords: ['mind', 'jump', 'quick', 'question'], isCustom: false },
  { id: 114, situation: '일정 조율', ko: '오늘 저녁에 10분만 통화해도 괜찮을까?', native: 'Do you mind if I give you a quick call tonight?', keywords: ['mind', 'give', 'quick', 'call', 'tonight'], isCustom: false },
  { id: 115, situation: '식사·메뉴', ko: '나 이 메뉴 하나만 더 추가해도 될까?', native: 'Do you mind if I add one more thing to the order?', keywords: ['mind', 'add', 'one', 'more', 'order'], isCustom: false },

  // [청크 24] That's a tough call (~는 결정하기 어렵네 / 난감하네)
  { id: 116, situation: '선택 고민', ko: '둘 다 장단이 뚜렷해서 그건 선뜻 고르기 어렵네.', native: "That's a tough call, both options have strong points.", keywords: ['tough', 'call', 'both', 'options'], isCustom: false },
  { id: 117, situation: '판단 유보', ko: '지금 상황에서 뭘 먼저 해야 할지는 진짜 난감하다.', native: "That's a tough call on what to prioritize right now.", keywords: ['tough', 'call', 'prioritize', 'right'], isCustom: false },
  { id: 118, situation: '조언 요청 시', ko: '네가 어떻게 해야 할지는 나도 쉽게 말 못 하겠네.', native: "That's a tough call, I wouldn't want to be in your shoes.", keywords: ['tough', 'call', 'shoes'], isCustom: false },
  { id: 119, situation: '일정·선택', ko: '두 약속 다 중요해서 하나를 포기하기가 참 어렵네.', native: "That's a tough call when both plans matter.", keywords: ['tough', 'call', 'both', 'plans'], isCustom: false },
  { id: 120, situation: '소비·구매', ko: '가격 차이가 꽤 나서 뭘 살지는 좀 고민되네.', native: "That's a tough call given the price difference.", keywords: ['tough', 'call', 'price', 'difference'], isCustom: false },

  // [청크 25] I'm all set with ~ (난 ~는 다 됐어 / 충분해)
  { id: 121, situation: '식사·음료', ko: '커피는 방금 마셔서 난 지금 딱 괜찮아.', native: "I'm all set with coffee, I just had a cup earlier.", keywords: ['all', 'set', 'coffee', 'cup'], isCustom: false },
  { id: 122, situation: '도움 거절', ko: '신경 써줘서 고마운데 난 혼자서도 다 할 수 있어.', native: "I'm all set, thanks for offering to help though.", keywords: ['all', 'set', 'thanks', 'help'], isCustom: false },
  { id: 123, situation: '준비 완료', ko: '출발할 짐은 이미 다 챙겨서 난 준비 끝났어.', native: "I'm all set to head out whenever you are.", keywords: ['all', 'set', 'head', 'out'], isCustom: false },
  { id: 124, situation: '식사·메뉴', ko: '배가 이미 불러서 난 더 안 시켜도 충분해.', native: "I'm all set on food, I'm pretty full already.", keywords: ['all', 'set', 'food', 'full'], isCustom: false },
  { id: 125, situation: '정보·설명', ko: '그 부분은 이미 다 확인했으니까 난 괜찮아.', native: "I'm all set on that, I already took care of it.", keywords: ['all', 'set', 'already', 'care'], isCustom: false },

  // [청크 26] At least ~ (적어도 ~는 되잖아 / ~라도 하니까 다행이지)
  { id: 126, situation: '긍정 전환', ko: '비 오긴 하지만 그래도 약속 취소 안 된 게 어디야.', native: 'At least we did not have to cancel our plans.', keywords: ['at', 'least', 'cancel', 'plans'], isCustom: false },
  { id: 127, situation: '위안·격려', ko: '예상보다 늦긴 했지만 그래도 오늘 안에 끝나잖아.', native: 'At least we are getting it wrapped up today.', keywords: ['at', 'least', 'wrapped', 'today'], isCustom: false },
  { id: 128, situation: '일상·날씨', ko: '바람은 좀 불어도 공기가 맑아서 그나마 낫네.', native: 'At least the air feels clean even with the wind.', keywords: ['at', 'least', 'air', 'clean', 'wind'], isCustom: false },
  { id: 129, situation: '실수·상황', ko: '큰 사고로 이어지지 않은 것만으로도 다행이지.', native: 'At least nobody got hurt or anything worse happened.', keywords: ['at', 'least', 'nobody', 'hurt'], isCustom: false },
  { id: 130, situation: '일정·여유', ko: '주말에 하루라도 쉴 시간이 생겨서 다행이야.', native: 'At least you get a full day to recharge this weekend.', keywords: ['at', 'least', 'day', 'recharge', 'weekend'], isCustom: false },

  // [청크 27] I'd rather ~ than ~ (~하느니 차라리 ~할래)
  { id: 131, situation: '취향·선택', ko: '시끄러운 술집 가느니 차라리 조용한 데서 얘기할래.', native: "I'd rather hang out somewhere quiet than go to a loud bar.", keywords: ['rather', 'quiet', 'loud', 'bar'], isCustom: false },
  { id: 132, situation: '이동·교통', ko: '막히는 차 안에서 기다리느니 차라리 걸어갈래.', native: "I'd rather walk than sit in bumper-to-bumper traffic.", keywords: ['rather', 'walk', 'sit', 'traffic'], isCustom: false },
  { id: 133, situation: '업무·일정', ko: '내일 아침에 부랴부랴 하느니 차라리 오늘 밤에 끝낼래.', native: "I'd rather finish it tonight than rush tomorrow morning.", keywords: ['rather', 'finish', 'tonight', 'rush', 'morning'], isCustom: false },
  { id: 134, situation: '식사·메뉴', ko: '무겁게 먹느니 차라리 간단하게 샌드위치 먹을래.', native: "I'd rather grab a light sandwich than eat something heavy.", keywords: ['rather', 'light', 'sandwich', 'heavy'], isCustom: false },
  { id: 135, situation: '연락·소통', ko: '문자로 길게 쓰느니 차라리 잠깐 통화하는 게 낫겠다.', native: "I'd rather hop on a quick call than type all that out.", keywords: ['rather', 'quick', 'call', 'type'], isCustom: false },

  // [청크 28] Keep me posted on ~ (~ 진행 상황 계속 알려줘)
  { id: 136, situation: '상황 공유', ko: '출발하거나 도착하면 진행 상황 계속 알려줘.', native: 'Keep me posted on how the trip goes.', keywords: ['keep', 'posted', 'trip', 'goes'], isCustom: false },
  { id: 137, situation: '일정 조율', ko: '시간 확정되면 나한테도 바로 업데이트해 줘.', native: 'Keep me posted on what time you end up meeting.', keywords: ['keep', 'posted', 'time', 'meeting'], isCustom: false },
  { id: 138, situation: '결과 기다림', ko: '연락 오면 어떻게 됐는지 바로 알려줘.', native: 'Keep me posted as soon as you hear back.', keywords: ['keep', 'posted', 'soon', 'hear', 'back'], isCustom: false },
  { id: 139, situation: '업무·진행', ko: '이 건 어떻게 진행되는지 계속 공유해 주세요.', native: 'Keep me posted on how this turns out.', keywords: ['keep', 'posted', 'turns', 'out'], isCustom: false },
  { id: 140, situation: '컨디션·안부', ko: '몸 상태 어떤지 계속 소식 전해줘.', native: 'Keep me posted on how you are feeling today.', keywords: ['keep', 'posted', 'feeling', 'today'], isCustom: false },

  // [청크 29] It depends on ~ (~에 따라 다르지 / ~하기 나름이야)
  { id: 141, situation: '일정·날씨', ko: '그건 날씨랑 그날 컨디션에 따라 다르지.', native: 'It depends on the weather and how I feel that day.', keywords: ['depends', 'weather', 'feel', 'day'], isCustom: false },
  { id: 142, situation: '소요 시간', ko: '길 막히는 정도에 따라 시간이 꽤 달라져.', native: 'It depends on how bad the traffic gets.', keywords: ['depends', 'bad', 'traffic', 'gets'], isCustom: false },
  { id: 143, situation: '선택·예산', ko: '예산을 어느 정도로 잡느냐에 따라 다르겠네.', native: 'It depends on what kind of budget you have in mind.', keywords: ['depends', 'budget', 'mind'], isCustom: false },
  { id: 144, situation: '참석 여부', ko: '그날 일이 몇 시에 끝나느냐에 따라 결정될 것 같아.', native: 'It depends on when I wrap up work that day.', keywords: ['depends', 'wrap', 'work', 'day'], isCustom: false },
  { id: 145, situation: '메뉴·취향', ko: '오늘 같이 가는 사람들이 뭘 먹고 싶어 하느냐에 달렸지.', native: 'It depends on what everyone else is in the mood for.', keywords: ['depends', 'everyone', 'mood'], isCustom: false },

  // [청크 30] I'll take my time ~ (천천히 할게 / 여유롭게 ~할게)
  { id: 146, situation: '여유·휴식', ko: '급할 거 없으니까 천천히 둘러보면서 갈게.', native: "I'll take my time looking around, no rush.", keywords: ['take', 'my', 'time', 'looking', 'rush'], isCustom: false },
  { id: 147, situation: '식사·티타임', ko: '시간 넉넉하니까 커피 마시면서 천천히 얘기하자.', native: "I'll take my time, we have plenty of room today.", keywords: ['take', 'my', 'time', 'plenty'], isCustom: false },
  { id: 148, situation: '결정·검토', ko: '성급하게 정할 일 아니니까 꼼꼼히 따져보고 결정할게.', native: "I'll take my time making sure it feels right.", keywords: ['take', 'my', 'time', 'making', 'right'], isCustom: false },
  { id: 149, situation: '이동·귀가', ko: '밤길 급하게 가지 말고 천천히 조심해서 들어가.', native: "Take your time getting home and watch your step.", keywords: ['take', 'your', 'time', 'getting', 'home'], isCustom: false },
  { id: 150, situation: '연습·마무리', ko: '한 번에 다 외우려 하지 말고 입에 붙을 때까지 천천히 해보자.', native: "I'll take my time and get comfortable with them one by one.", keywords: ['take', 'my', 'time', 'comfortable', 'one'], isCustom: false },

  // [청크 31] I get the feeling that ~ (~라는 느낌이 들어 / 뭔가 ~할 것 같아)
  { id: 151, situation: '직감·분위기', ko: '왠지 오늘 일정이 조금 꼬일 것 같은 느낌이 들어.', native: 'I get the feeling that today is going to get a bit messy.', keywords: ['feeling', 'today', 'bit', 'messy'], isCustom: false },
  { id: 152, situation: '상대 심경', ko: '그 사람 지금 뭔가 숨기고 있는 것 같은 느낌이 들더라.', native: 'I get the feeling that he is holding something back.', keywords: ['feeling', 'holding', 'something', 'back'], isCustom: false },
  { id: 153, situation: '진행 상황', ko: '생각보다 순조롭게 풀릴 것 같은 예감이 들어.', native: 'I get the feeling that this is going to work out smoothly.', keywords: ['feeling', 'work', 'out', 'smoothly'], isCustom: false },
  { id: 154, situation: '상대 반응', ko: '그쪽에서 별로 내키지 않아 하는 눈치더라고.', native: 'I get the feeling that they are not really on board.', keywords: ['feeling', 'not', 'on', 'board'], isCustom: false },
  { id: 155, situation: '일상·날씨', ko: '금방이라도 소나기가 한바탕 쏟아질 것 같은 기분이야.', native: 'I get the feeling that a downpour is about to hit.', keywords: ['feeling', 'downpour', 'about', 'hit'], isCustom: false },

  // [청크 32] What I meant was ~ (내가 말하려던 건 ~였어 / 요점은 ~)
  { id: 156, situation: '오해 정정', ko: '내가 말하려던 건 그런 뜻이 아니었어, 오해하지 마.', native: 'What I meant was not that at all, do not get me wrong.', keywords: ['meant', 'not', 'at', 'all', 'wrong'], isCustom: false },
  { id: 157, situation: '요점 정리', ko: '내 요점은 지금 당장 무리할 필요는 없다는 거야.', native: 'What I meant was that we do not need to rush it right now.', keywords: ['meant', 'do', 'not', 'need', 'rush'], isCustom: false },
  { id: 158, situation: '의도 설명', ko: '그냥 가볍게 제안해 본 거지 강요하려는 건 아니었어.', native: 'What I meant was just throwing it out there as an idea.', keywords: ['meant', 'throwing', 'out', 'idea'], isCustom: false },
  { id: 159, situation: '표현 다듬기', ko: '내가 하고 싶었던 말은 조금 더 천천히 가자는 거였어.', native: 'What I meant was taking things a bit slower.', keywords: ['meant', 'taking', 'things', 'bit', 'slower'], isCustom: false },
  { id: 160, situation: '상황 보충', ko: '내 말은 조건이 맞을 때만 해보는 게 좋겠다는 뜻이야.', native: 'What I meant was only doing it if the terms make sense.', keywords: ['meant', 'doing', 'terms', 'make', 'sense'], isCustom: false },

  // [청크 33] I can't help but ~ (~하지 않을 수가 없어 / 자꾸 ~하게 돼)
  { id: 161, situation: '걱정·신경', ko: '결과가 어떻게 나올지 자꾸 신경이 쓰이네.', native: "I can't help but wonder how it is going to turn out.", keywords: ['cant', 'help', 'wonder', 'turn', 'out'], isCustom: false },
  { id: 162, situation: '비교·감상', ko: '예전 생각이 자꾸 나서 마음이 좀 그러네.', native: "I can't help but compare how things used to be.", keywords: ['cant', 'help', 'compare', 'used'], isCustom: false },
  { id: 163, situation: '습관·행동', ko: '바빠도 자꾸 폰을 한 번씩 들여다보게 되네.', native: "I can't help but check my phone every few minutes.", keywords: ['cant', 'help', 'check', 'phone'], isCustom: false },
  { id: 164, situation: '공감·안타까움', ko: '그 얘기를 들으니까 안쓰러운 마음이 들 수밖에 없더라.', native: "I can't help but feel bad for him after hearing that.", keywords: ['cant', 'help', 'feel', 'bad', 'hearing'], isCustom: false },
  { id: 165, situation: '웃음·반응', ko: '그 표정을 보니까 나도 모르게 피식 웃음이 나더라.', native: "I can't help but laugh whenever I think of that face.", keywords: ['cant', 'help', 'laugh', 'face'], isCustom: false },

  // [청크 34] Let's play it by ear (상황 봐서 유동적으로 하자)
  { id: 166, situation: '일정 조율', ko: '날씨랑 그날 상황 봐서 그때 정하자.', native: "Let's play it by ear depending on the weather.", keywords: ['play', 'by', 'ear', 'weather'], isCustom: false },
  { id: 167, situation: '저녁 약속', ko: '일 끝나는 시간 봐서 유연하게 움직이자.', native: "Let's play it by ear once we see how late work runs.", keywords: ['play', 'by', 'ear', 'late', 'work'], isCustom: false },
  { id: 168, situation: '여행·이동', ko: '미리 빡빡하게 짜지 말고 현장 분위기 봐서 하자.', native: "Let's play it by ear and see how we feel when we get there.", keywords: ['play', 'by', 'ear', 'feel', 'there'], isCustom: false },
  { id: 169, situation: '약속·모임', ko: '오늘 저녁 모임은 일단 상황 봐서 결정하자.', native: "Let's play it by ear for tonight and keep it flexible.", keywords: ['play', 'by', 'ear', 'tonight', 'flexible'], isCustom: false },
  { id: 170, situation: '주말 계획', ko: '주말 일정은 컨디션 봐서 그때 맞추자.', native: "Let's play it by ear over the weekend.", keywords: ['play', 'by', 'ear', 'weekend'], isCustom: false },

  // [청크 35] I'm all for ~ (난 ~에 전적으로 찬성이야)
  { id: 171, situation: '동의·찬성', ko: '일찍 시작해서 일찍 끝내는 거 난 대찬성이야.', native: "I'm all for starting early and wrapping up sooner.", keywords: ['all', 'starting', 'early', 'wrapping'], isCustom: false },
  { id: 172, situation: '방식 동의', ko: '복잡하게 하지 말고 심플하게 가는 거 완전 찬성해.', native: "I'm all for keeping things simple and straightforward.", keywords: ['all', 'keeping', 'things', 'simple'], isCustom: false },
  { id: 173, situation: '제안 수용', ko: '먼저 쉬고 나중에 다시 얘기하자는 거 난 좋아.', native: "I'm all for taking a breather before talking more.", keywords: ['all', 'taking', 'breather', 'talking'], isCustom: false },
  { id: 174, situation: '방향 동의', ko: '불필요한 과정 줄이는 방향이라면 난 적극 찬성이야.', native: "I'm all for cutting out unnecessary steps.", keywords: ['all', 'cutting', 'out', 'unnecessary'], isCustom: false },
  { id: 175, situation: '일상 제안', ko: '오늘은 집에서 조용히 쉬는 거 난 찬성이야.', native: "I'm all for taking it easy at home today.", keywords: ['all', 'taking', 'easy', 'home'], isCustom: false },

  // [청크 36] It's up to you / Leave it to me (~는 네 선택에 달렸어 / 나한테 맡겨)
  { id: 176, situation: '선택 위임', ko: '어디서 먹을지는 네 취향대로 골라, 난 다 좋아.', native: "It's up to you where we eat, I'm good either way.", keywords: ['up', 'to', 'you', 'eat', 'good'], isCustom: false },
  { id: 177, situation: '결정 위임', ko: '최종 결정은 네가 편한 쪽으로 해.', native: "It's up to you, go with whatever feels right.", keywords: ['up', 'to', 'you', 'whatever', 'feels'], isCustom: false },
  { id: 178, situation: '역할 분담', ko: '예약이랑 동선 짜는 건 나한테 맡겨둬.', native: 'Leave the booking and route planning to me.', keywords: ['leave', 'booking', 'route', 'me'], isCustom: false },
  { id: 179, situation: '일정 조율', ko: '시간대는 네 스케줄에 맞추는 게 좋겠어.', native: "It's up to you, pick a time that works best for you.", keywords: ['up', 'to', 'you', 'pick', 'time'], isCustom: false },
  { id: 180, situation: '문제 해결', ko: '이 부분은 내가 알아서 처리할 테니까 신경 쓰지 마.', native: 'Leave this part to me, I will take care of it.', keywords: ['leave', 'part', 'me', 'take', 'care'], isCustom: false },

  // [청크 37] I'm not saying ~, but ~ (~하려는 말은 아니지만, 그래도 ~)
  { id: 181, situation: '조심스러운 의견', ko: '누구 탓하려는 건 아니지만, 미리 확인했으면 좋았을 텐데.', native: "I'm not saying it's anyone's fault, but we could have checked earlier.", keywords: ['not', 'saying', 'fault', 'checked', 'earlier'], isCustom: false },
  { id: 182, situation: '우회적 피드백', ko: '나쁘다는 말은 아니지만, 조금만 더 다듬으면 좋을 것 같아.', native: "I'm not saying it's bad, but it could use a little polish.", keywords: ['not', 'saying', 'bad', 'little', 'polish'], isCustom: false },
  { id: 183, situation: '현실 짚기', ko: '안 된다고 단정 짓는 건 아니지만, 현실적으로 쉽진 않아.', native: "I'm not saying it's impossible, but it won't be easy.", keywords: ['not', 'saying', 'impossible', 'easy'], isCustom: false },
  { id: 184, situation: '선 긋기·뉘앙스', ko: '기분 상하게 하려는 건 아니지만, 솔직히 좀 아쉽네.', native: "I'm not saying this to upset you, but it's a bit disappointing.", keywords: ['not', 'saying', 'upset', 'disappointing'], isCustom: false },
  { id: 185, situation: '신중한 제안', ko: '무조건 반대하는 건 아니지만, 한 번 더 따져보자.', native: "I'm not saying no, but let's think it through once more.", keywords: ['not', 'saying', 'no', 'think', 'through'], isCustom: false },

  // [청크 38] Chances are ~ (아마 ~일 가능성이 높아)
  { id: 186, situation: '예상·추측', ko: '퇴근 시간대라 아마 길이 꽤 막힐 거야.', native: 'Chances are traffic is going to be pretty heavy.', keywords: ['chances', 'are', 'traffic', 'heavy'], isCustom: false },
  { id: 187, situation: '연락·상황', ko: '지금쯤이면 아마 자리에 돌아왔을 거야.', native: 'Chances are he is back at his desk by now.', keywords: ['chances', 'are', 'back', 'desk'], isCustom: false },
  { id: 188, situation: '날씨·일정', ko: '주말에도 비가 이어질 가능성이 꽤 있어.', native: 'Chances are it will keep raining through the weekend.', keywords: ['chances', 'are', 'raining', 'weekend'], isCustom: false },
  { id: 189, situation: '인기·대기', ko: '저녁 피크 때 가면 아마 줄을 좀 서야 할 거야.', native: 'Chances are we will have to wait in line during dinner rush.', keywords: ['chances', 'are', 'wait', 'line', 'dinner'], isCustom: false },
  { id: 190, situation: '일정·마감', ko: '이 페이스로 가면 아마 제시간에 끝낼 수 있을 거야.', native: 'Chances are we can wrap this up on time.', keywords: ['chances', 'are', 'wrap', 'on', 'time'], isCustom: false },

  // [청크 39] How come ~? (어쩌다 ~하게 됐어? / 왜 갑자기 ~해?)
  { id: 191, situation: '궁금증·질문', ko: '어쩌다 일정이 갑자기 이렇게 바뀐 거야?', native: 'How come the schedule changed so suddenly?', keywords: ['how', 'come', 'schedule', 'changed', 'suddenly'], isCustom: false },
  { id: 192, situation: '상황 질문', ko: '왜 갑자기 발걸음을 돌린 거야?', native: 'How come you turned around all of a sudden?', keywords: ['how', 'come', 'turned', 'around', 'sudden'], isCustom: false },
  { id: 193, situation: '안부·근황', ko: '요즘 왜 이렇게 연락이 뜸했어?', native: 'How come I have not heard from you much lately?', keywords: ['how', 'come', 'heard', 'lately'], isCustom: false },
  { id: 194, situation: '의문 제기', ko: '어쩌다 이 얘기가 여기까지 흘러온 거지?', native: 'How come we ended up talking about this?', keywords: ['how', 'come', 'ended', 'up', 'talking'], isCustom: false },
  { id: 195, situation: '컨디션 질문', ko: '왜 갑자기 표정이 안 좋아졌어? 무슨 일 있어?', native: 'How come you look so serious all of a sudden?', keywords: ['how', 'come', 'look', 'serious', 'sudden'], isCustom: false },

  // [청크 40] Better late than never (늦더라도 안 하는 것보다 낫지)
  { id: 196, situation: '격려·여유', ko: '조금 늦긴 했지만 아예 안 하는 것보다 훨씬 낫지.', native: 'Better late than never, at least we are getting it done.', keywords: ['better', 'late', 'than', 'never', 'done'], isCustom: false },
  { id: 197, situation: '늦은 연락·복귀', ko: '이제라도 시작했으니 다행이지, 늦더라도 안 하는 것보단 낫잖아.', native: 'Better late than never, glad you finally got around to it.', keywords: ['better', 'late', 'than', 'never', 'finally'], isCustom: false },
  { id: 198, situation: '지각·합류', ko: '조금 늦게 합류했어도 같이할 수 있어서 다행이야.', native: 'Better late than never, good to have you here.', keywords: ['better', 'late', 'than', 'never', 'good'], isCustom: false },
  { id: 199, situation: '정리·복습', ko: '지금이라도 다시 짚고 넘어가니까 훨씬 낫네.', native: 'Better late than never when it comes to catching up.', keywords: ['better', 'late', 'than', 'never', 'catching'], isCustom: false },
  { id: 200, situation: '마무리·응원', ko: '천천히라도 끝까지 가는 게 중요하니까, 늦더라도 낫지!', native: 'Better late than never, keep going at your own pace.', keywords: ['better', 'late', 'than', 'never', 'pace'], isCustom: false },
// [청크 41] Speaking of which, ~ (그 말 들으니까 생각났는데 / 그 얘기 나온 김에 ~)
  { id: 201, situation: '화제 연결', ko: '그 말 들으니까 생각났는데, 나 어제 그거 확인해 봤어.', native: 'Speaking of which, I actually checked on that yesterday.', keywords: ['speaking', 'which', 'checked', 'yesterday'], isCustom: false },
  { id: 202, situation: '일정 환기', ko: '그 얘기 나온 김에, 다음 주 약속 시간도 한 번 더 체크하자.', native: 'Speaking of which, we should double check next week too.', keywords: ['speaking', 'which', 'double', 'check', 'week'], isCustom: false },
  { id: 203, situation: '물건·준비', ko: '그 말 꺼낸 김에, 우산이나 외투 챙겼는지 확인해 봐.', native: 'Speaking of which, did you grab your umbrella or jacket?', keywords: ['speaking', 'which', 'grab', 'umbrella', 'jacket'], isCustom: false },
  { id: 204, situation: '연락·안부', ko: '그 얘기 들으니 생각나네, 걔한테 아직 답장을 못 했어.', native: 'Speaking of which, I still owe him a reply.', keywords: ['speaking', 'which', 'owe', 'reply'], isCustom: false },
  { id: 205, situation: '식사·메뉴', ko: '그 말 나온 김에, 오늘 저녁에 뭐 먹을지도 슬슬 정하자.', native: 'Speaking of which, let us figure out dinner tonight.', keywords: ['speaking', 'which', 'figure', 'dinner', 'tonight'], isCustom: false },

  // [청크 42] I wouldn't mind ~ (~해도 나쁘지 않아 / ~하면 좋겠다)
  { id: 206, situation: '휴식·여유', ko: '오늘은 집에서 아무것도 안 하고 푹 쉬어도 나쁘지 않겠어.', native: "I wouldn't mind taking it easy at home today.", keywords: ['wouldnt', 'mind', 'taking', 'easy', 'home'], isCustom: false },
  { id: 207, situation: '음료·간식', ko: '지금 아이스 커피 한 잔 마시면 딱 좋을 것 같은데.', native: "I wouldn't mind grabbing an iced coffee right now.", keywords: ['wouldnt', 'mind', 'grabbing', 'iced', 'coffee'], isCustom: false },
  { id: 208, situation: '일정·조율', ko: '오늘 일 조금 일찍 끝나도 난 전혀 상관없어.', native: "I wouldn't mind wrapping up a little early today.", keywords: ['wouldnt', 'mind', 'wrapping', 'early', 'today'], isCustom: false },
  { id: 209, situation: '장소·분위기', ko: '사람 덜 붐비는 조용한 곳으로 가도 난 괜찮아.', native: "I wouldn't mind heading somewhere a bit quieter.", keywords: ['wouldnt', 'mind', 'heading', 'somewhere', 'quieter'], isCustom: false },
  { id: 210, situation: '식사·메뉴', ko: '오늘은 면이나 국물 있는 음식 먹어도 나쁘지 않겠다.', native: "I wouldn't mind having something warm for dinner.", keywords: ['wouldnt', 'mind', 'having', 'something', 'warm'], isCustom: false },

  // [청크 43] That's easier said than done (말이야 쉽지 / 그게 말처럼 쉬운 일이 아니야)
  { id: 211, situation: '현실 공감', ko: '스트레스 받지 말라고 하는 건 말이야 쉽지.', native: "That's easier said than done when you're under pressure.", keywords: ['easier', 'said', 'than', 'done', 'pressure'], isCustom: false },
  { id: 212, situation: '습관·변화', ko: '잠드는 시간 규칙적으로 맞추는 게 말처럼 쉽지가 않네.', native: "That's easier said than done with an irregular schedule.", keywords: ['easier', 'said', 'than', 'done', 'schedule'], isCustom: false },
  { id: 213, situation: '의사 결정', ko: '미련 없이 딱 끊어내는 게 말처럼 쉬운 일이 아니잖아.', native: "That's easier said than done when you're attached.", keywords: ['easier', 'said', 'than', 'done'], isCustom: false },
  { id: 214, situation: '절약·관리', ko: '지출 줄이면서 마음 편히 있는 게 말이야 쉽지.', native: "That's easier said than done when expenses pile up.", keywords: ['easier', 'said', 'than', 'done', 'expenses'], isCustom: false },
  { id: 215, situation: '업무·속도', ko: '빠르게 처리하면서도 실수 안 하는 게 쉽지가 않네.', native: "That's easier said than done when everything is urgent.", keywords: ['easier', 'said', 'than', 'done', 'urgent'], isCustom: false },

  // [청크 44] I ended up ~ing (결국 ~하게 됐어 / 돌고 돌아 ~했네)
  { id: 216, situation: '결과 공유', ko: '처음엔 다른 걸 하려다 결국 이거 하게 됐어.', native: 'I ended up going with a completely different plan.', keywords: ['ended', 'up', 'going', 'different', 'plan'], isCustom: false },
  { id: 217, situation: '식사·선택', ko: '고민하다가 결국 그냥 제일 무난한 메뉴로 시켰어.', native: 'I ended up ordering the usual after all.', keywords: ['ended', 'up', 'ordering', 'usual'], isCustom: false },
  { id: 218, situation: '일정·귀가', ko: '생각보다 일이 길어져서 결국 늦게 들어가게 됐네.', native: 'I ended up getting back way later than planned.', keywords: ['ended', 'up', 'getting', 'back', 'later'], isCustom: false },
  { id: 219, situation: '이동·교통', ko: '차가 너무 막혀서 결국 지하철로 갈아탔어.', native: 'I ended up taking the subway because of traffic.', keywords: ['ended', 'up', 'taking', 'subway', 'traffic'], isCustom: false },
  { id: 220, situation: '쇼핑·소비', ko: '구경만 하려다 결국 하나 사서 나왔네.', native: 'I ended up buying one thing even though I just dropped by.', keywords: ['ended', 'up', 'buying', 'one', 'thing'], isCustom: false },

  // [청크 45] Give me a second / Give me a minute (잠깐만 기다려줘 / 1분만)
  { id: 221, situation: '잠시 대기', ko: '잠깐만, 지금 확인하고 있는 중이야.', native: 'Give me a second, I am checking on that right now.', keywords: ['give', 'me', 'second', 'checking'], isCustom: false },
  { id: 222, situation: '물건 찾기', ko: '1분만, 핸드폰 어디 뒀는지 찾고 나갈게.', native: 'Give me a minute to grab my phone and keys.', keywords: ['give', 'me', 'minute', 'grab', 'phone'], isCustom: false },
  { id: 223, situation: '정리·마무리', ko: '잠깐만 시간 줘, 이것만 저장하고 갈게.', native: 'Give me a second to save this before I head out.', keywords: ['give', 'me', 'second', 'save'], isCustom: false },
  { id: 224, situation: '생각·고민', ko: '잠깐만, 머릿속으로 계산 좀 해보고 대답할게.', native: 'Give me a minute to think through the timing.', keywords: ['give', 'me', 'minute', 'think', 'timing'], isCustom: false },
  { id: 225, situation: '통화·응대', ko: '잠깐만 기다려 줄래? 문 좀 열어주고 올게.', native: 'Give me a second, someone is at the door.', keywords: ['give', 'me', 'second', 'door'], isCustom: false },

  // [청크 46] I see where you're coming from (네 입장이 뭔지 알겠어 / 무슨 뜻인지 알겠네)
  { id: 226, situation: '입장 이해', ko: '네 입장에서 보면 그렇게 생각하는 게 이해가 가.', native: "I see where you're coming from, that makes sense.", keywords: ['see', 'where', 'coming', 'from', 'makes', 'sense'], isCustom: false },
  { id: 227, situation: '다른 의견 존중', ko: '네 말 뜻은 알겠는데, 나는 조금 다르게 봐.', native: "I see where you're coming from, though I see it a bit differently.", keywords: ['see', 'where', 'coming', 'from', 'differently'], isCustom: false },
  { id: 228, situation: '걱정 공감', ko: '네가 왜 걱정하는지 알겠어, 일리가 있네.', native: "I see where you're coming from, you have a point.", keywords: ['see', 'where', 'coming', 'from', 'point'], isCustom: false },
  { id: 229, situation: '일정·조율', ko: '네 사정 들으니까 무슨 말인지 알겠어.', native: "I see where you're coming from given your schedule.", keywords: ['see', 'where', 'coming', 'from', 'schedule'], isCustom: false },
  { id: 230, situation: '완곡한 수용', ko: '그쪽 입장은 충분히 이해가 가네.', native: "I see where you're coming from on that one.", keywords: ['see', 'where', 'coming', 'from'], isCustom: false },

  // [청크 47] What brings you here? (여긴 어쩐 일이야? / 어떻게 오셨어요?)
  { id: 231, situation: '반가운 만남', ko: '오랜만이네! 이 동네엔 어쩐 일이야?', native: 'Long time no see! What brings you over here?', keywords: ['long', 'time', 'see', 'brings', 'here'], isCustom: false },
  { id: 232, situation: '방문·안부', ko: '오늘 이쪽엔 무슨 일로 들른 거야?', native: 'What brings you to this part of town today?', keywords: ['brings', 'part', 'town', 'today'], isCustom: false },
  { id: 233, situation: '갑작스러운 방문', ko: '어, 갑자기 여긴 어쩐 일이야? 무슨 일 있어?', native: 'Oh hey, what brings you by out of nowhere?', keywords: ['brings', 'by', 'nowhere'], isCustom: false },
  { id: 234, situation: '근처 마주침', ko: '어? 여기서 마주치다니, 이 근처엔 어쩐 일이야?', native: 'What brings you around here today?', keywords: ['brings', 'around', 'here', 'today'], isCustom: false },
  { id: 235, situation: '방문 인사', ko: '오늘 어떻게 여기까지 오시게 됐어요?', native: 'What brings you in today?', keywords: ['brings', 'in', 'today'], isCustom: false },

  // [청크 48] Take it easy (무리하지 마 / 편하게 해 / 진정해)
  { id: 236, situation: '컨디션 챙기기', ko: '오늘 너무 무리하지 말고 컨디션 관리 잘해.', native: 'Take it easy today and get some rest.', keywords: ['take', 'easy', 'today', 'rest'], isCustom: false },
  { id: 237, situation: '여유 갖기', ko: '급하게 굴지 말고 천천히 편하게 해.', native: 'Take it easy, there is no rush at all.', keywords: ['take', 'easy', 'no', 'rush'], isCustom: false },
  { id: 238, situation: '퇴근·배웅', ko: '오늘 하루도 고생 많았어, 푹 쉬면서 들어가!', native: 'Take it easy tonight and recharge!', keywords: ['take', 'easy', 'tonight', 'recharge'], isCustom: false },
  { id: 239, situation: '부담 완화', ko: '너무 부담 갖지 말고 편한 대로 해봐.', native: 'Take it easy, do not put too much pressure on yourself.', keywords: ['take', 'easy', 'pressure'], isCustom: false },
  { id: 240, situation: '주말·휴식', ko: '주말에는 일 생각 접어두고 푹 쉬어.', native: 'Take it easy this weekend and unplug a bit.', keywords: ['take', 'easy', 'weekend'], isCustom: false },

  // [청크 49] Count me in / Count me out (나도 낄게 / 나는 빠질게)
  { id: 241, situation: '참석 의사', ko: '재밌겠다, 그 모임 나도 낄게!', native: 'Sounds fun, count me in!', keywords: ['sounds', 'fun', 'count', 'me', 'in'], isCustom: false },
  { id: 242, situation: '불참 의사', ko: '이번엔 일정이 좀 안 맞아서 나는 빠질게.', native: 'I have a conflict this time, so count me out.', keywords: ['conflict', 'time', 'count', 'me', 'out'], isCustom: false },
  { id: 243, situation: '참석 의사', ko: '저녁 같이 먹는 거라면 나도 당연히 참여할게.', native: 'If we are grabbing dinner, count me in.', keywords: ['grabbing', 'dinner', 'count', 'me', 'in'], isCustom: false },
  { id: 244, situation: '불참 의사', ko: '오늘은 컨디션이 영 아니라서 이번엔 빠질게, 미안.', native: 'I am not feeling up to it tonight, so count me out.', keywords: ['feeling', 'tonight', 'count', 'me', 'out'], isCustom: false },
  { id: 245, situation: '참석 의사', ko: '주말 나들이 가는 거면 나도 같이 갈래!', native: 'If you are heading out this weekend, count me in!', keywords: ['heading', 'out', 'weekend', 'count', 'me', 'in'], isCustom: false },

  // [청크 50] Long story short, ~ (간단히 요약하자면 / 결론만 말하자면 ~)
  { id: 246, situation: '요약·결론', ko: '길게 말할 거 없이 결론만 말하자면, 일정이 미뤄졌어.', native: 'Long story short, the schedule got pushed back.', keywords: ['long', 'story', 'short', 'schedule', 'pushed'], isCustom: false },
  { id: 247, situation: '상황 설명', ko: '자세한 건 길고, 간단히 말하면 결국 잘 해결됐어.', native: 'Long story short, everything worked out in the end.', keywords: ['long', 'story', 'short', 'worked', 'out'], isCustom: false },
  { id: 248, situation: '경과 공유', ko: '요점만 짧게 말하자면, 차가 너무 막혔다는 거야.', native: 'Long story short, we hit heavy traffic along the way.', keywords: ['long', 'story', 'short', 'traffic'], isCustom: false },
  { id: 249, situation: '결론 전달', ko: '길게 설명할 필요 없이, 이번 주엔 어렵게 됐어.', native: 'Long story short, we cannot make it happen this week.', keywords: ['long', 'story', 'short', 'week'], isCustom: false },
  { id: 250, situation: '마무리 요약', ko: '결론만 짚자면, 다음 주에 다시 보는 걸로 정했어.', native: 'Long story short, we decided to catch up next week.', keywords: ['long', 'story', 'short', 'decided', 'next', 'week'], isCustom: false },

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
            <div className="mascot-avatar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 12C4 8.5 7.8 6 12.5 6C15.6 6 18 7.3 19.3 9L22 7.2V16.8L19.3 15C18 16.7 15.6 18 12.5 18C7.8 18 4 15.5 4 12Z"
                  fill="#E8E0FF"
                  stroke="#6C5CE7"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle cx="8.2" cy="10.8" r="1.1" fill="#4C3BCF" />
              </svg>
            </div>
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
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 12C4 8.5 7.8 6 12.5 6C15.6 6 18 7.3 19.3 9L22 7.2V16.8L19.3 15C18 16.7 15.6 18 12.5 18C7.8 18 4 15.5 4 12Z"
      fill="#E8E0FF"
      stroke="#6C5CE7"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="8.2" cy="10.8" r="1.1" fill="#4C3BCF" />
  </svg>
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