# Mục lục phiên bản

Mỗi phần của app có một **mã**. Mỗi phiên bản của phần đó có mã riêng, gắn với một commit trong lịch sử git; code của phiên bản ấy nằm nguyên trong commit đó. Muốn lấy lại phiên bản nào thì gọi mã của nó, ví dụ: "lấy lại FLASH-1", "dùng POD-5 nhưng giữ phím của POD-9", "so sánh THEATER-4 với THEATER-12".

- **V1** = `961cf80` (5/11): bản cuối cùng **trước 2.0**. Mọi mã có đuôi `-1` là phần đó ở V1, trừ những phần chỉ có từ 2.0 trở đi (Podcast, theater, focus, đồng hồ, hiệu ứng toàn màn hình): với các phần này, `-1` là bản đầu tiên của chúng.
- **Hiện tại** = commit mới nhất trên `main`.

Cột "Hàm chính" là tên hàm hoặc hằng trong `index.html`. Tên không đổi giữa các phiên bản, trừ khi có ghi chú.

---

## Học câu (Lessons)

### LISTEN: Listening (thẻ nghe câu video)
| Mã | Commit | Là gì |
|---|---|---|
| LISTEN-1 | `961cf80` | Bản V1: thẻ nghe, phát clip, Show, Again/Good, list transcript và popup chi tiết |
| LISTEN-2 | `901658b` | Bỏ nút vào mode; câu video không còn tính New/Due |
| LISTEN-3 | `fc25c6d` | Câu video tính lại New/Due/Done (học ở theater); thẻ cũ chỉ còn trong task |
| LISTEN-4 | `326581f` | Task cũng học câu video ở theater (chấm hết câu thì sang từ, ✕ là rời task); bỏ code thẻ nghe trong task |
| LISTEN-5 | `8c5952b` | Xoá hẳn code thẻ nghe Listening cũ (khung video + câu, lớp che sóng âm, batch, thanh cuộn riêng); Speaking không đổi |
| LISTEN-6 | `044b041` | Clip luôn phát từ đúng video của nó, không lẫn sang video bài khác (Today nhiều bài) |
| LISTEN-7 | `50076ee` | Clip YouTube chưa ra tiếng sau 3 giây thì đọc tạm bằng TTS (Lessons và Vocabulary) |
| LISTEN-8 | `df4ddc2` | Mặt trước lặp lại khi đang ở giai đoạn nghe (Podcast, Interpreter, flashcard video); Speaking và mặt dịch giữ nguyên |
| LISTEN-9 | `8ec0afc` | Đếm nghe giống Vocabulary: nghe ít nhất nửa khi thẻ đã hiện vẫn được tính dù bị cắt ngang |

Hàm chính: `isListenMode`, `listenBatch`, `startSequenceLoop`, `stopSequenceLoop`, `startLoop`, `toggleLoopForRow`, `segmentReached`, `seamTo`, `render`, `gradeCard`, `applyGrade`, `cardInMode`, `modeScopeRows`, `lessonStudyMode`.

### SPEAK: Speaking (tờ đề)
| Mã | Commit | Là gì |
|---|---|---|
| SPEAK-1 | `961cf80` | Tờ đề có gáy và dòng kẻ, Hint rồi Show |
| SPEAK-2 | `407f09e` | Trong focus: tờ mờ kính, không gáy, không dòng kẻ |
| SPEAK-3 | `3f33aa9` | Chỉ câu + notes; bỏ Hint; mặt trước tự đổi: câu khoét một từ hoặc chỉ từ khoá để nhớ cả câu |
| SPEAK-4 | `4fe949e` | Hiển thị như SPEAK-2 (câu hỏi, Hint, Show câu trả lời); dạng khoét từ / từ khoá chỉ cho câu đơn không có `/câu hỏi` |
| SPEAK-5 | `f9e5447` | Chỗ trống rộng đúng bằng từ, Show chỉ hiện từ vào chỗ trống, không gì xê dịch |
| SPEAK-6 | `1acf767` | Chỗ trống là gạch chân mảnh bình thường (2 px, nhạt), không còn thanh dày bo tròn |
| SPEAK-7 | `cc9a4dd` | Trong focus vẫn là tờ giấy có gáy và dòng kẻ như cũ (bỏ tờ mờ kính) |
| SPEAK-8 | `71d9610` | Sổ còng luôn ít nhất 2 còng (tờ Speaking, sổ ☰ Full, tờ Today) |
| SPEAK-9 | `b62d155` | Chưa Show thì ← →, Return, nút Again/Good đều Show (Hint) trước, lần sau mới chấm |
| SPEAK-10 | `bf2ae84` | Điện thoại: khi đáp án còn ẩn, chạm vào câu hỏi luôn là Hint/Show, không bị đổi thành tra từ |
| SPEAK-11 | `7e11c45` | Về Speaking cũ: mặt trước luôn là câu nguyên vẹn (câu hỏi, Hint, Show); bỏ hẳn câu khoét từ và dạng chỉ từ khoá |
| SPEAK-12 | `8e2c0f1` | Sửa lỗi: danh sách từ bên phải tờ Speaking lặp một từ nhiều lần khi nhiều thẻ cùng lưu từ đó; giờ mỗi từ một lần |
| SPEAK-13 | `1e5c337` | Số thứ tự danh sách từ: một cột rộng theo số dài nhất, căn phải theo dấu chấm, cách chữ 8px (10. trở đi không còn dính chữ) |
| SPEAK-14 | `827abf4` | Notes trên tờ Speaking nhỏ hơn câu chính 2px: 18/26 (điện thoại 16/22) |
| SPEAK-15 | `4cc5934` | Bỏ mọi nút đọc TTS bên Lessons: không còn ▶ trước câu (☰ Full, Speaking) và 🔊 trong editor thẻ; video vẫn giữ ô thời gian |
| SPEAK-16 | `9810a75` | Câu hỏi (Q) màu tím riêng ở mọi nơi (editor, notebook, paper), khác màu từ tra; Q trong editor to 24px |
| SPEAK-17 | `f30087a` | Câu hỏi (Q) đổi từ tím sang vàng mù tạt (không dùng tím) |
| SPEAK-18 | `06d560e` | Editor thẻ: xuống dòng/dòng trống giữa các dòng trả lời không còn tự nhân đôi khi lưu (1 → 2 → 4), xoá được |
| SPEAK-19 | `99c81b3` | Trang giấy: danh sách từ theo đúng thứ tự trong Notes của thẻ; dòng dài xuống dòng thụt vào dưới chữ, số đứng riêng |
| SPEAK-20 | `2d4b3b8` | Câu hỏi (Q) đổi sang cam đất #c0582a |
| SPEAK-21 | `e8ee937` | Editor thẻ: xoá dòng trống không còn gộp các dòng phía trên thành câu hỏi; quy tắc 2 lần xuống dòng chỉ áp khi vừa gõ tại con trỏ |
| SPEAK-22 | `307e6ef` | Dòng đầu của thẻ luôn là câu hỏi, từ dòng 2 là câu trả lời (Vocabulary: từ rồi nghĩa); bỏ quy tắc 2 lần xuống dòng, ký tự ẩn đánh dấu câu hỏi và tờ giấy gáy trên cho thẻ không có câu hỏi; thẻ cũ được tách lại khi mở |
| SPEAK-23 | `4168fd2` | Dọn hàm thừa còn lại sau SPEAK-22 |
| SPEAK-24 | `0d9c527` | Ô ＋ thêm thẻ lề đều như ô sửa (16px quanh chữ, Notes và Save cách đều); thẻ dài (cả bài hát) không còn làm trang từ điển báo Bad Request; dòng từ gõ trong Notes của ô ＋ thành từ của thẻ khi Save; từ trong câu hỏi trên tờ giấy là mực thường |
| SPEAK-25 | `31f7f24` | Dòng `từ: nghĩa` đã có trong Notes của thẻ tự thành từ khi mở app (câu được tô màu, Notes thành danh sách từ đánh số); ghi chú thường trên tờ giấy xuống dòng thẳng dưới chữ |
| SPEAK-26 | `b18212a` | Dòng `từ: nghĩa` trong Notes dạng dòng thường (có hoặc không có •) cũng thành từ của thẻ: tô màu, lookup, thẻ Vocabulary |
| SPEAK-27 | `46ce14e` | Ô sửa: dòng Q chỉ lớn hơn A 2px (20/18) như mọi nơi; dấu - đầu dòng từ bị bỏ |
| SPEAK-28 | `03beaf0` | Rule từ đơn giản: mọi dòng `từ: nghĩa` trong Notes là từ (gạch đầu dòng hay dòng thường), dòng khác là ghi chú; bỏ điều kiện cả danh sách phải là từ |
| SPEAK-29 | `49d2a14` | Trả lại sổ còng phía trên: thẻ chỉ một câu (không có câu trả lời) là câu thường mực đen trên tờ còng trên, cả ☰ Full; thẻ có câu trả lời còng trái |
| SPEAK-30 | `ae0d984` | Câu hỏi lớn hơn câu trả lời 6px ở mọi nơi: tờ giấy và list 26/20, ô sửa và điện thoại 24/18 |
| SPEAK-31 | `d065cfb` | Câu hỏi to hơn 6px chỉ trên tờ Speaking (26/20, điện thoại 24/18); list và ô sửa trả về như cũ |
| SPEAK-32 | `7b27273` | Từ nằm trong câu hỏi giữ màu xanh lá/xanh dương như mọi nơi (không còn mực đen) |
| SPEAK-33 | `84b20a0` | Câu hỏi (Q) in đậm, màu chữ thường thay cho màu cam; pinyin vẫn giữ màu cam riêng |
| SPEAK-34 | `56126f7` | Speaking thành nhập vai kiểu Many Lives: không phụ đề (2 nhân vật đi vào, bong bóng trên đầu, không khung, cả màn focus là sân khấu) / phụ đề (chỉ chat 2 bên); câu dài tự cắt nhiều bong bóng |
| SPEAK-35 | `818a820` | Mỗi thẻ một cảnh phủ cả màn: địa điểm theo nội dung (nha sĩ, quán ăn, trường, sân bay…), giờ trong ngày (sáng/trưa/hoàng hôn/đêm), nhân vật đổi theo thẻ |
| SPEAK-36 | `43ed1a9` | Hint/Show không vẽ lại màn (hết nháy): bong bóng trả lời hiện lần lượt như chat, rồi Notes; sân khấu nằm gọn giữa thanh trên và thanh dưới, bong bóng/Notes dài cuộn trong chỗ của nó; nhận cảnh theo đầu từ (Great ≠ eat), thêm niềng răng |
| SPEAK-37 | `705f2b6` | Bỏ hẳn Speaking cũ (tờ giấy, Hint, không tiếng): hội thoại 2 người như chat AI, có giọng đọc riêng mỗi người, bong bóng hiện theo giọng đọc, chat ở giữa nối tiếp qua các thẻ (6 thẻ gần nhất), 2 nhân vật to ở 2 góc dưới tràn màn, cảnh và nhân vật theo bài; Notes thành ghi chú nhỏ trong chat; ··· căn giữa |
| SPEAK-38 | `acdc5a0` | Chữ chạy theo giọng đọc (karaoke như Many Lives, tự chạy theo nhịp khi giọng không báo vị trí); dùng nút 🔊 và tốc độ có sẵn ở thanh trên; chat rộng tới ~1040px; Show xám sau khi hiện |
| SPEAK-39 | `3ac7955` | Miệng chỉ cử động khi giọng đang thật sự đọc, theo từng từ (đứng yên lúc giọng chưa bắt đầu hay ngắt); bỏ các thẻ đã qua khỏi chat |
| SPEAK-40 | `e4cd0b5` | ··· và câu chữ là một bong bóng: người kia "gõ" ··· rồi bong bóng giãn mượt ra thành câu đầu, chữ hiện dần; Show giãn ··· bên bạn thành câu trả lời |
| SPEAK-41 | `fb8bba6` | Karaoke chỉ tô từ đang đọc như Many Lives, bỏ làm mờ các từ chưa đọc |
| SPEAK-42 | `4d0cf8e` | Chuyển ··· → chữ mượt hơn: câu dàn sẵn đủ cỡ rồi mở dần (không dàn chữ lại từng khung hình, hết giật), giọng đọc bắt đầu khi bong bóng đã mở; ··· gõ 0,5 giây |
| SPEAK-43 | `0965956` | Chấm Good/Again bằng búa của theater (xanh từ phải, đỏ từ trái) đập vào đoạn chat, loé màu + tia lửa, thẻ sau hiện ngay sau cú đập; điện thoại chỉ loé + tia lửa |
| SPEAK-44 | `093c29b` | Búa không ngẫu nhiên: luôn đập đúng giữa khung chat, cùng một góc vung |
| SPEAK-45 | `46e605b` | Click vào bong bóng là đọc lại bong bóng đó (trước đó click vào chữ mở bảng tra từ nên không có tiếng); từ xanh lá/xanh dương vẫn mở bảng của nó; click đúp hoặc E để sửa thẻ |
| SPEAK-46 | `ad3ec0d` | Hết nhảy khi ··· thành câu: chiều cao bong bóng (và khoảng cách) tăng dần nên câu phía trên trượt lên êm; mọi bong bóng mới và ô ghi chú mở cùng kiểu; bỏ khoảng trống thừa của lượt chưa hiện |
| SPEAK-47 | `2306104` | Búa Speaking theo nhịp mới: hiện và đập cùng lúc |
| SPEAK-48 | `fc268fb` | Nghe là chính: hiện câu trả lời xong thì cả lượt hỏi–đáp tự lặp mãi tới khi chấm, mỗi vòng nghe trọn +1; thanh 🎧 kiểu thanh máu dưới 🆕⏳✅ |
| SPEAK-49 | `eae1f9f` | Notes thành bảng nhỏ trên bầu trời (dưới 🆕⏳✅ và thanh 🎧), không nằm trong chat; bỏ viền khi đang đọc; nhân vật không nhô lên khi tới lượt; ··· cao một dòng, rộng ≥80px; nút 🔊 có điện giật khi chờ và vòng chạy khi đọc như mọi nơi |
| SPEAK-50 | `e152c26` | Bong bóng có đuôi ngay từ lúc mở; viền sáng khi đọc vẽ vào trong (không đổi cỡ); hết nhảy: bỏ chiều cao tối thiểu 20px thừa, khoảng cách giữa lượt và lề Notes tăng dần cùng bong bóng, nhịp mở êm hơn; số trên thanh 🎧 cố định bề rộng |
| SPEAK-51 | `18e1b3f` | Nút Show sau khi hiện thành ▶/⏸ như các mode khác; thanh 🎧 cách hàng 🆕⏳✅ 12px, bảng Notes cách thanh 12px; chat dài tràn lên khỏi màn hình, nằm dưới thanh trên và mờ dần ở đó |
| SPEAK-52 | `cc01820` | Viền khi đọc thành ánh sáng mềm (viền mờ bên trong + quầng nhẹ), hiện và tắt dần trong 0,5 giây, không còn bật giật |
| SPEAK-53 | `60dd15a` | Chỉ đếm lần nghe sau khi Show, câu hỏi đọc ở mặt trước không tính |
| SPEAK-54 | `5d702e7` | Chat Speaking cuộn được (bánh xe/vuốt), không bị kéo về cuối khi đang cuộn; bảng từ bỏ khỏi đỉnh màn, thành popup bên đầu nhân vật trái khi rê/chạm (📝 báo có từ), phụ đề thì vẫn ở đỉnh nhưng cuộn được |
| SPEAK-55 | `b06b410` | Speaking trong task Today (gộp bài): có bể đếm nghe (và đếm được), nút 🔊/tốc độ bật thay vì nút YouTube khoá, nút ▶/⏸ sau Show, búa Good/Again như trong bài |
| SPEAK-56 | `100e110` | Bể nghe Speaking: +1 cho mỗi lượt Q rồi A đọc liền, cộng khi câu A cuối đọc xong (trước đây cộng sau Q của lượt sau) |
| SPEAK-57 | `f50790c` | Speaking: mở ô sửa/popup từ/tiếng từ chỉ tạm dừng, đóng hết thì đọc tiếp từ bong bóng đang đọc (luật của theater) |
| SPEAK-58 | `45191d7` | Speaking: đã hiện đáp án thì đoạn hội thoại phát một lần; chỉ lặp khi bật 🔁 Loop |
| SPEAK-59 | `7147c4b` | Bong bóng từ của Speaking: bóng tròn trắng chỉ có số từ (viền màu nhấn, bồng bềnh), đuôi nhọn chỉ xuống đầu thay 2 chấm; rê chuột/chạm mới mở danh sách |
| SPEAK-60 | `700d88f` | Speaking words note: white thought cloud with three dots (no number, no tail) until opened |
| SPEAK-61 | `be99b02` | Đám mây từ trong Speaking gợn tròn khắp xung quanh như bóng truyện tranh, có đuôi nhọn chỉ xuống đầu |
| SPEAK-62 | `93af938` | Đám mây từ trong Speaking bớt gợn: 7 gợn to, tròn hơn thay vì 10 gợn dày |
| SPEAK-63 | `1416871` | Bong bóng từ trong Speaking thành oval trơn có đuôi nhọn, ba chấm xám (bỏ gợn mây) |
| SPEAK-64 | `4be51cf` | Câu trả lời tiếng Trung/Nhật chia thành nhiều bong bóng tại 。！？ như tiếng Anh; bong bóng ghi chú "…" và đuôi là một khối liền một bóng, mở ra mượt thành chính nó, chữ xếp sẵn khổ cuối rồi lộ ra, chấm mờ dần khi chữ hiện |
| SPEAK-65 | `c3a938d` | Trang sổ tay (☰ Full bài text): chữ Hàn/Nhật/Trung dùng font không chân của hệ thống như mọi danh sách khác, chữ Latin vẫn Georgia |
| SPEAK-66 | `ffb030e` | Số thứ tự trong notes của Speaking và số dòng Interpreter đổi sang màu chữ, không còn xám |
| SPEAK-67 | `de102ab` | Notes Speaking: số canh phải, dòng xuống hàng thụt thẳng dưới chữ, 10. trở lên không đẩy lệch chữ |
| SPEAK-68 | `bef3d73` | Speaking: thẻ không cần nghe /10, học thẳng 3 chấm (Good đầu tiên là chấm 1) |
| SPEAK-69 | `97d4772` | Xóa thẻ trong Speaking dừng ngay cuộc hội thoại của thẻ đó, không đọc tiếp câu của thẻ đã xóa |

Hàm chính: `speakRoleHtml`, `speakRun`, `speakGrow`, `speakLine`, `speakWrap`, `speakMark`, `speakToggle`, `speakFit`, `speakScene`, `speakSegs`, `speakSay`, `ieltsFrontHtml`, `entryHidden`, `revealAction`, `render` (nhánh `groupViewStyle === "ielts"`). Cùng `ieltsHints`, `ieltsHintNext`, `ieltsHintId` (Hint).

### FULL: ☰ Full / ☰ List (danh sách thẻ)
| Mã | Commit | Là gì |
|---|---|---|
| FULL-1 | `961cf80` | Danh sách thẻ, sửa trong popup, vuốt xoá có bóng thiên thần |
| FULL-2 | `c18533e` | 🌐 hiện bản dịch dưới mỗi câu chưa có câu trả lời (của notes hoặc máy dịch) |
| FULL-3 | `cd20830` | Bản dịch là dòng đầu của notes, cùng kiểu chữ, màu xanh câu trả lời |
| FULL-4 | `128c757` | Bản dịch thẳng lề câu, cách đều 8px trên dưới |
| FULL-5 | `0ab30de` | Thanh của list bỏ nút phát YouTube và tốc độ, chỉ còn đếm và 🌐 |
| FULL-6 | `de95b47` | Khoảng trên/dưới mỗi dòng bằng nhau (12px, điện thoại 10px) |
| FULL-7 | `263aa9b` | Khoảng cách đều: trên/dưới mỗi dòng như nhau, câu → dịch → notes → list từ cách đều, thẳng lề trái với câu |
| FULL-8 | `e711572` | Bản dịch đã có trong Notes thì chỉ hiện một lần (không thêm dòng dịch xanh, không dịch máy lại), trong danh sách và ô sửa |
| FULL-9 | `d29dbc4` | Bản dịch nằm trong Notes của câu video được chuyển hẳn thành bản dịch của câu (xanh, giãn dòng như dịch máy); trong list, dịch không còn nằm cạnh câu ngắn; ô sửa giãn dòng dịch đều |
| FULL-10 | `021e4d9` | Bấm ＋ mở luôn ô thẻ, con trỏ ở dòng Q (Lessons và Vocabulary); Esc khi ô trống đóng cửa sổ thêm |
| FULL-11 | `b18212a` | 🌐 lại ẩn/hiện mọi bản dịch (cả bản đã lưu); bản dịch câu video sửa được trong ô sửa, chỉ dịch lại khi câu Q đổi |
| FULL-12 | `ba6026e` | Chấm đầu dòng trong Notes (☰ Full, ☰ List) nằm đúng giữa chữ thường của dòng đầu, không còn lệch lên trên |

Hàm chính: `render`, `openEdit`, `openEditPopup`, `deleteRow`, `deleteRows`, `selectRow`, `clearRowSelection`, `updateSelBar`.

### THEATER: Màn hình YouTube
| Mã | Commit | Là gì |
|---|---|---|
| THEATER-1 | `519f494` | Bản thử kiểu Language Reactor: dòng dưới video, thanh công tắc |
| THEATER-2 | `c029ea3` | Bố cục như trang YouTube: list bên trái, video bên phải |
| THEATER-3 | `8ca564e` | Sân khấu pixel-art |
| THEATER-4 | `919c4b2` | Sân khấu kiểu thường: phong cảnh dịu, khung mờ kính |
| THEATER-5 | `798a262` | Thanh chỉ có icon; A S D; dải tốc độ đầy đủ; vòng trên mốc thời gian |
| THEATER-6 | `391466a` | Sửa trong popup, pinyin từng chữ, hover từ, ✎ mỗi dòng, blur, lặp 1/2/3 |
| THEATER-7 | `8aeddd0` | Nút dịch chỉ khi có bản dịch; Loop bật/tắt; thẻ hover nhỏ |
| THEATER-8 | `ec87315` | Đủ rule mode học: lookup, E/Delete/W/⌘C, chọn câu trên điện thoại |
| THEATER-9 | `931a9a1` | Chỉ để xem: không toolbar, thanh phụ đề kéo được, AP |
| THEATER-10 | `d7529d5` | Phụ đề kiểu LR: không nền; ‹ ↻ › bên trái; AP và ↕ bên phải |
| THEATER-11 | `fc25c6d` | Có lại thanh học: New/Due/Done, Again/Good |
| THEATER-12 | `6c036a1` | List là bài học: chỉ câu cần học, chấm xong bay ra |
| THEATER-13 | `a577e49` | Che giao diện YouTube, nền phụ đề, Loop/Blur, Enter chấm, undo về chỗ cũ |
| THEATER-14 | `231e50f` | Mỗi câu là thẻ (lookup, E/Delete/⌘C, Shift); điện thoại chấm bằng thanh đáy |
| THEATER-15 | `ef5c3e9` | AP xuống thanh dưới; pinyin một dòng riêng trên câu; công tắc bật tô đặc, hover chỉ viền |
| THEATER-16 | `d0a1d9b` | Trang bài YouTube lại là list dưới video to; theater thành mode học trong focus (nút tròn), thanh trên chung, khung sáng |
| THEATER-17 | `5c96a13` | Dịch máy khi câu chưa có bản dịch (Aa, mặc định tắt); chế độ dịch cabin: hiện bản dịch, che câu gốc, V để mở |
| THEATER-18 | `914c1a6` | Dịch cabin bằng tai: máy đọc bản dịch (không hiện chữ), V mở và phát câu gốc |
| THEATER-19 | `adac075` | Video co theo chiều cao cửa sổ, thanh dưới luôn thấy |
| THEATER-20 | `e360770` | Máy tính như YouTube: công tắc lên thanh trên, video to hết cỡ, list cao bằng video, căn giữa |
| THEATER-21 | `0f925e0` | Công tắc thành biểu tượng; cabin học như thường: mặt trước máy đọc bản dịch, Show phát câu YouTube, chấm để sang câu |
| THEATER-22 | `128179a` | Tốc độ dùng chung danh sách của app: 1x, 1.25x, 1.5x, 1.75x, 2x |
| THEATER-23 | `e66c962` | Đủ rule mode học: Delete/⌘C cho câu đang học, thanh chép/xoá luôn có trên điện thoại, xoá xong sang câu kế |
| THEATER-24 | `c18533e` | Bản dịch tải sẵn khi mở bài, bật là hiện ngay |
| THEATER-25 | `da9358e` | Che nút ▶ mặc định của YouTube khi dừng bằng nút ▶ của app |
| THEATER-26 | `e91ef83` | Bỏ nút che; sang câu kế chỉ phát tiếp, không tua lại khi video đã đứng đúng chỗ (không tải lại) |
| THEATER-27 | `5be7a60` | Dùng lại trình phát đã tải của trang bài (chuyển vào không tải lại), nhảy câu phát ngay như list |
| THEATER-28 | `8849ce4` | Giao diện tối kiểu trang học video: hàng nút dưới video (công tắc, ◀ ▶ ▶\|, lặp), câu dưới hàng nút, list tối bên phải |
| THEATER-29 | `abc1ae4` | Vừa một màn hình, nút gọn không chồng, list không nền, bấm công tắc tức thì (không vẽ lại list) |
| THEATER-30 | `128c757` | Mốc thời gian nằm đầu dòng chữ, chữ chảy xuống dưới (như list) |
| THEATER-31 | `da72c88` | Câu dưới hàng nút hiện đủ, không thanh cuộn; cabin làm mờ video tới khi Show (như Listening cũ) |
| THEATER-32 | `de95b47` | Câu lại nằm trên video; công tắc logic với nhau; list chữ đều, câu đang phát rõ, mốc ở dòng pinyin, bỏ nền vàng |
| THEATER-33 | `12512ba` | Câu đang phát luôn có trong list (câu chưa tới hạn hiện mờ); điện thoại không có list |
| THEATER-34 | `4c0bd1b` | Điện thoại: chỉ một hàng công tắc, phát/Show/chấm ở thanh đáy chung |
| THEATER-35 | `ac7eddc` | Chữ trên video to hơn, ô cỡ chữ 100/125/150% |
| THEATER-36 | `3f267a2` | Space = S = nút ▶: Show / dừng / phát lại câu, không tự sang câu; bỏ nút ↻; giãn dòng đồng nhất |
| THEATER-37 | `e3f8f8c` | Undo/redo về đúng câu cũ; câu đã chấm/xoá không hiện lại trong list; câu trên video thao tác như câu học (không play/pause) |
| THEATER-38 | `e3f8f8c` | Điện thoại: video hiện trọn, công tắc ẩn, chạm video mới hiện (4 giây) |
| THEATER-39 | `412375f` | Interpreting/AP dừng cuối câu không nhảy sang câu sau; bỏ nút ‹ ▶ ›; điện thoại: video sát trên, câu giữa khoảng còn lại |
| THEATER-40 | `adcb8b7` | Điện thoại: chạm 2 lần vào câu trên video mở khung sửa |
| THEATER-41 | `bf607d0` | Mở là tự phát câu đầu cần học (interpreting: đọc bản dịch); lệnh dừng trễ của trang bài không dừng theater nữa |
| THEATER-42 | `a5ddea2` | Phím tắt: E mở sửa với con trỏ trong câu (Return lưu ngay); công tắc/tốc độ không giữ bàn phím nữa |
| THEATER-43 | `b578a92` | Hàng công tắc căn giữa dưới video; ô cỡ chữ trên điện thoại không cắt chữ |
| THEATER-44 | `90a4621` | Công tắc Interpreter / Watch ở thanh trên; mở luôn là Interpreter: video to, ẩn list, chỉ còn 拼, cỡ chữ, tốc độ; bỏ nút 🎧 |
| THEATER-45 | `47a4813` | Công tắc Interpreter / Watch dùng icon (🎧 và màn hình + list), tên hiện khi trỏ chuột |
| THEATER-46 | `863ac6c` | Hàng nút dưới video cách đều video và mép dưới; tay nắm ↕ kéo câu lên xuống (nhớ vị trí); bấm câu mở ô sửa; Interpreter: A = Again, D = Good |
| THEATER-47 | `e9be2a3` | Interpreter: chưa Show thì mọi phím/nút chấm (A, D, ← →, Return, nút điện thoại) đều Show trước, lần sau mới chấm |
| THEATER-48 | `bba0a99` | Từ kiểu Reactor: pinyin trên từng từ, rê sáng cả từ + pinyin kèm nghĩa, bấm từ để thêm; R nghe lại; nút sound + speed trên thanh trên có vòng; xoá có nhát chém, câu sau ẩn |
| THEATER-49 | `fd11ef1` | Xoá chém đôi cả màn hình như mọi mode; nút sound giật tia sét khi chờ tiếng; bỏ tay nắm, kéo câu từ mép trái/phải video |
| THEATER-50 | `44a73bc` | Luật học như mọi mode: đếm theo giới hạn ngày, câu ẩn không lookup, đã Show thì lặp, đổi mode về mặt trước; 🌐 ở Interpreter; câu cách mép 8%; ô sửa giữa màn hình nền tối; nút sound đồng bộ ⏸ |
| THEATER-51 | `80128d9` | Điện thoại: câu căn giữa video và ô copy/✕ khi ô đó hiện; câu dịch lặp hai lần (phụ đề tách đôi) chỉ viết một lần |
| THEATER-52 | `31ff949` | Interpreter trên máy tính: video full màn, thanh trên và hàng nút nổi trên video |
| THEATER-53 | `86a7bf3` | Interpreter: YouTube phủ kín màn, không dải đen hai bên; bấm từ mở popup từ điển; Esc trong popup không đóng theater |
| THEATER-54 | `cebda15` | Interpreter: hàng nút gom trong một khung tối, cách câu và mép dưới bằng nhau; câu không kéo xuống dưới hàng nút (hay lên dưới thanh trên); kéo câu bằng hai mép của chính thanh câu |
| THEATER-55 | `a46cc82` | Mép kéo thanh câu: dải sáng mờ dần vào trong ở hai mép (như mép mờ khi cuộn), thay viền cứng |
| THEATER-56 | `0a92bb6` | Đếm: dòng Again tính vào ⏳ tới khi quay lại; ô của dòng đang học luôn sáng sau mỗi lần chấm (trước bị tắt xen kẽ) |
| THEATER-57 | `d0dfb12` | Interpreter: chưa Show mà bật 🌐 thì thanh chỉ hiện câu dịch (bỏ khối mờ), Show thì câu gốc hiện trên |
| THEATER-58 | `7b097cc` | Câu dịch trong hộp tối riêng ôm sát chữ như phụ đề YouTube, chữ nhỏ hơn câu gốc 2 px ở mọi cỡ (cả phone) |
| THEATER-59 | `4b95902` | Mặt trước: câu gốc vẫn hiện mờ tại chỗ cũ, câu dịch hộp riêng ngay dưới (bỏ kiểu chỉ còn câu dịch của THEATER-57) |
| THEATER-60 | `adf7c9a` | Dòng Again luôn quay lại cuối hàng, không bị chèn lên đầu khi bộ đếm đổi |
| THEATER-61 | `a09ce83` | Chấm/xoá dùng đúng hiệu ứng chung (đóng dấu ✓/✕ trượt, chém đôi) chỉ trên thanh câu, video thật vẫn chạy; viền mờ khớp góc từng hộp; thanh câu mỗi lần mở về dưới |
| THEATER-62 | `9fab495` | Cửa sổ hẹp trên máy tính giữ bố cục máy tính (video phủ, câu đè, chữ nhỏ lại); Watch giữ danh sách dưới video; nút ✕ không mất; kiểu điện thoại chỉ cho máy cảm ứng |
| THEATER-63 | `8ac06e3` | Vuốt trên điện thoại: thanh câu chạy theo ngón tay, phải = Good, trái = Again, câu ẩn thì Show trước; popup streak không còn nuốt thao tác chạm (mọi mode) |
| THEATER-64 | `59a5528` | Ô sửa dòng video có Q/A như mọi ô (Q đổi màu, A là câu dịch hiện ở theater); vuốt chỉ chấm khi đã Show ở mọi mode |
| THEATER-65 | `4346d3a` | Chấm xong dòng mới hiện mờ ngay trong lúc dòng cũ trượt đi, không chờ hiệu ứng |
| THEATER-66 | `5a7e278` | Câu dịch nhỏ hơn câu gốc 5 px ở mọi cỡ (máy tính, cửa sổ hẹp, phone) |
| THEATER-67 | `147e4a7` | Điện thoại: một lần vuốt là chấm (kể cả khi chữ còn mờ), cả video + dòng chạy theo tay, ✓/✕ to hiện ngay; Watch có danh sách dòng dưới video |
| THEATER-68 | `7569d81` | Bỏ nút "dừng cuối mỗi dòng" (AP) và phím Q: loop đã giữ dòng, Interpreter tự dừng |
| THEATER-69 | `d83250a` | Bài nhập mới: gộp dòng phụ đề theo ~30 giây thay vì 3 dòng; Vocabulary chỉ hiện và phát đúng dòng chứa từ |
| THEATER-70 | `e0b6605` | Danh sách dòng: nhãn giờ hiện lại khi bật pinyin (拼) |
| THEATER-71 | `cae72ba` | Danh sách dòng: nhãn giờ căn giữa cụm pinyin + chữ khi bật 拼 |
| THEATER-72 | `752baca` | Phím M lại chuyển chế độ: bài video ☰ Full ↔ theater, bài chữ ☰ Full ↔ Speaking |
| THEATER-73 | `eb18bd5` | Nút âm thanh của theater khi đang phát tô trắng đặc (kèm vòng), như mọi công tắc đang bật |
| THEATER-74 | `e365c01` | Phụ đề trên video: bản dịch nằm trên câu (máy tính và điện thoại) |
| THEATER-75 | `7e05282` | Bỏ gộp câu tự động khi nhập; thêm ô gộp cho cả bài (1 line, 15 s, 30 s, 1 min) tách lại được; dịch nhỏ hơn 2px |
| THEATER-76 | `3db2710` | Khung bản dịch trên video giống khung câu gốc: bo góc 12px, cùng nền và lề |
| THEATER-77 | `516773f` | Ô gộp câu có thêm ở thanh công cụ của bài (cạnh 🌐); phụ đề dài quá thì cuộn trong khung, không tràn lên trên |
| THEATER-78 | `e627dc9` | Ô gộp câu: đổi "1 line" thành "Off" |
| THEATER-79 | `b009d48` | Mức gộp Easy/Medium/Hard/Expert, mỗi mức giữ tiến độ riêng (hết lỗi thẻ đã chấm quay lại); đổi mức dừng tiếng, về mặt trước; bản dịch và câu cuộn riêng |
| THEATER-80 | `91d10b4` | Bỏ mức Expert (1 phút) |
| THEATER-81 | `14b9d0b` | Medium/Hard: dịch theo từng câu rồi ghép, đọc theo từng câu (hết lỗi không dịch/không đọc); bản dịch máy lưu vào bài để xem offline |
| THEATER-82 | `c482dc8` | Interpreter: vòng âm thanh chạy một lượt trên cả đoạn ghép, không quay lại sau mỗi câu nhỏ |
| THEATER-83 | `3a2502a` | Sửa lỗi mất thẻ: đổi Easy/Medium/Hard khi học từ Today giờ ghép câu trong từng bài, thẻ ghép giữ đúng bài của nó (trước đó bài bị xóa sạch thẻ) |
| THEATER-84 | `adaec17` | Dịch muộn vào Answer: nhấn giữ (hoặc chuột phải) 🌐 ở ☰ Full / theater → Translate into answers, ghi bản dịch vào Answer các thẻ chưa có, hiện Translating… khi đang dịch, Undo được |
| THEATER-85 | `3ce1e51` | Translate into answers trong theater: tự bật bản dịch để thấy Translating… và Answer mới, chạy được trong Today task, Esc chỉ đóng menu |
| THEATER-86 | `cd78bd9` | Card editor hiện bản dịch (khi 🌐 bật) ở chỗ Answer, dưới câu, màu xanh, chỉ đọc |
| THEATER-87 | `6c507d0` | Interpreter (PC): phụ đề không còn đè thanh trên, trên/dưới cách đều 16px; phụ đề dài cuộn bên trong, không thanh cuộn, mép mờ dần báo còn chữ |
| THEATER-88 | `344f2ed` | Bản dịch phụ đề to hơn: 22/28/35px (100/125/150%); bản dịch trong danh sách dòng có màu xanh Answer (sáng hơn ở dòng đang nói) |
| THEATER-89 | `4b9e660` | Chuyển Interpreter → Watch: video tự phát lại từ dòng đang ở, giọng đọc bản dịch dừng hẳn (không đọc tiếp câu sau) |
| THEATER-90 | `c78bdc4` | Điện thoại: theater chỉ còn Interpreter (bỏ Watch); công cụ luôn hiện, chỉ biểu tượng; chạm video là play/pause; cắt khung để không thấy tiêu đề/thẻ của YouTube |
| THEATER-91 | `cc79fc5` | Điện thoại: công cụ hiện giá trị ngắn (1 line/15s/30s, 125%, 1.25x); video khi dừng bị làm mờ để không lộ màn hình dừng của YouTube |
| THEATER-92 | `3e2fd1c` | Điện thoại: nút nối dòng là icon 1/2/3 vạch (Easy/Medium/Hard), không còn chữ |
| THEATER-93 | `fb7f3ee` | Điện thoại: bỏ làm mờ video khi dừng; dải tối dưới nút chạm đáy video (hết hở viền); nút nối dòng là 1/2/3 vạch ngang bằng nhau xếp chồng |
| THEATER-94 | `052ff6f` | Điện thoại: nút đè lên đáy video như máy tính, bỏ dải tối phía sau |
| THEATER-95 | `0417e42` | Video dừng thì phủ lớp tối (không mờ) để che ô của YouTube, cả điện thoại và máy tính |
| THEATER-96 | `05350a9` | Watch: bỏ nút làm mờ chữ |
| THEATER-97 | `41a9347` | Dừng video không còn phủ tối hay làm mờ gì; nút tốc độ / Easy / Aa luôn giữ kiểu tối, không bị trắng |
| THEATER-98 | `c0fce84` | List Watch giữ nguyên mọi câu khi chấm điểm, câu đã chấm có dấu ✓/✕ ở góc trên phải |
| THEATER-99 | `908b6f0` | Thay dấu góc bằng màu ô thời gian: xanh lá = Good, đỏ = Again, không chiếm chỗ chữ |
| THEATER-100 | `c1b115a` | Phím M: ☰ Full → Interpreter → Watch → ☰ Full |
| THEATER-101 | `c32a7f7` | Watch: chấm điểm/xoá chỉ tác động lên đúng câu (nháy màu dòng, ô thời gian bật màu; xoá thành bóng ma có cánh), không quét cả màn hình |
| THEATER-102 | `8b5fcbc` | Watch: khung phụ đề trên video cũng nháy xanh/đỏ khi chấm điểm |
| THEATER-103 | `18b6375` | Watch: chấm điểm làm viền khung video sáng xanh/đỏ (thay cho hộp phụ đề) |
| THEATER-104 | `34e9196` | Theater nhớ chế độ (Interpreter/Watch) và mọi công tắc (loop, pinyin, dịch, tốc độ, cỡ chữ) từ lần trước, không còn mặc định |
| THEATER-105 | `8202c5f` | Phím M: Full → theater ở chế độ lần trước → chế độ còn lại → Full |
| THEATER-106 | `b313d5e` | Viền sáng của khung video khi chấm điểm dày hơn: 6px (trước 4px) |
| THEATER-107 | `5d8b09f` | Viền sáng khung video khi chấm: giữ sáng ~0,5 giây rồi mờ dần, tổng 1,6 giây (trước 0,8 giây) |
| THEATER-108 | `029b07e` | Watch: chấm điểm làm sáng viền cả màn hình focus (xanh/đỏ) thay cho viền khung video |
| THEATER-109 | `459364f` | Viền sáng cả màn hình khi chấm: nhanh như trước (0,8 giây, không giữ), dày hơn (12px) |
| THEATER-110 | `1ecbffa` | Thanh trên của theater: cách mép trên và cách video đều 16px (trước dưới chỉ 8px) |
| THEATER-111 | `cdf7320` | Watch: chấm điểm làm video nhún (Good) hoặc lắc ngang (Again), bỏ viền màu màn hình |
| THEATER-112 | `2bd51ca` | Trả lại viền sáng cả màn hình khi chấm (như THEATER-109), bỏ nhún/lắc video |
| THEATER-113 | `385e894` | Watch: chấm điểm cho dấu ✓/✕ bật ra giữa video rồi bay về bộ đếm ✅/⏳ (ô đếm nảy), thay viền sáng |
| THEATER-114 | `9d1d590` | Watch: dấu ✓/✕ to 120px, giữ một nhịp rồi bay đúng chỗ theo rule (✅ chỉ khi đủ 5 Good, ⏳ chỉ khi đến hạn ngay, còn lại về pill giờ của dòng) |
| THEATER-115 | `441a9bc` | Watch: dấu ✓/✕ hiện sẵn giữa video và bay đi ngay, không bật lên hay dừng |
| THEATER-116 | `fcece67` | Watch: dấu bay nền trắng, ✓ xanh / ✕ đỏ |
| THEATER-117 | `95839b1` | Watch: bỏ dấu bay; khi chấm, cả nền tối quanh video loé xanh đậm (Good) / đỏ đậm (Again) rồi về đen, pill giờ nảy |
| THEATER-118 | `d067879` | Watch: nền đổi màu đứng yên 0,6 giây rồi về đen ngay, không mờ dần |
| THEATER-119 | `be595cc` | Watch: chấm dùng lại cú lướt Good/Again của Vocab, nằm trên nền đen dưới mọi thứ khác (xanh lướt phải, đỏ lướt trái) |
| THEATER-120 | `79be32c` | Watch: bỏ hết hiệu ứng chấm, chỉ còn pill giờ đổi màu |
| THEATER-121 | `aeb8ea2` | Watch: khi chấm, một bản trong mờ của khung video bị hút dần vào pill giờ của dòng (chậm rồi nhanh, co lại), pill phồng nhẹ khi nhận |
| THEATER-122 | `19589ff` | Watch: thay cú hút cả khung bằng dòng chất lỏng chảy mượt từ phụ đề vào pill giờ |
| THEATER-123 | `91cea7f` | Watch: dòng chảy rút ngay từ dưới dòng phụ đề (từ cuối về đầu), không gom giọt đè lên chữ |
| THEATER-124 | `0441e00` | Watch: chữ phụ đề vừa chấm đổi xanh/đỏ, tan thành giọt dưới chữ rồi chảy vào pill giờ; phụ đề kế tiếp hiện dần thay chỗ |
| THEATER-125 | `678aa53` | Watch: ô phụ đề vừa chấm đổi xanh/đỏ, vo lại như tờ giấy (mép gom không đều) thành cục rồi xoay bay vào pill giờ |
| THEATER-126 | `b6dd994` | Watch: ô phụ đề vừa chấm hoá chất lỏng xanh/đỏ, mép chảy vào không đều thành giọt rồi thành dòng chảy vào pill giờ |
| THEATER-127 | `ff072f1` | Watch: ô phụ đề hoá chất lỏng và tràn thẳng thành dòng vào pill giờ (phía gần chảy trước), không gom giọt |
| THEATER-128 | `6bcd1c9` | Watch: dòng chảy mảnh 12px từ mép dưới phụ đề vào pill giờ, không phủ cả ô |
| THEATER-129 | `b9c5f52` | Watch: chất lỏng nằm dưới chữ phụ đề (chữ vẫn đọc được), rút ra mượt, thon dần thành dòng vào pill giờ |
| THEATER-130 | `f852afd` | Watch: cả ô chất lỏng gom hết về một điểm ngẫu nhiên trên mép ô (gần trước, xa sau) rồi mới thành dòng chảy vào pill |
| THEATER-131 | `4408160` | Watch: gom hết cả ô phụ đề (phủ kín ô), luôn dồn về mép phía pill, độ cao điểm gom và nhịp từng phần ngẫu nhiên |
| THEATER-132 | `ee79941` | Watch: chất lỏng luôn nằm dưới mọi phụ đề, kể cả dòng kế tiếp đang hiện, không bao giờ đè lên chữ |
| THEATER-133 | `f11d1e4` | Watch: phụ đề + chất lỏng là một khối; phụ đề kế tiếp chỉ hiện khi dòng chảy đã rời chỗ đó, không còn che dòng chảy |
| THEATER-134 | `e4c469f` | Watch: phụ đề đổi A→B ngay như cũ; ô phụ đề hoá chất lỏng nằm dưới chữ B, trên nền ô, rồi rút về phía pill |
| THEATER-135 | `206a372` | Watch: hết lag hiệu ứng chảy (bộ lọc chỉ phủ vùng giữa phụ đề và pill thay vì cả màn hình, ít giọt hơn) |
| THEATER-136 | `191c28c` | Watch: lớp chất lỏng lấy đúng cỡ ô phụ đề đang hiện, không lòi ra khi câu trước dài hơn |
| THEATER-137 | `8da2d0c` | Watch: pill giờ chỉ đổi xanh/đỏ khi dòng chảy tới, không tô sẵn |
| THEATER-138 | `1f4d920` | Watch (máy tính): bỏ phụ đề trên video và ô cỡ chữ; khi chấm, viền video xanh/đỏ chạy quanh khung, gom về một điểm ngẫu nhiên phía list rồi chảy vào pill giờ |
| THEATER-139 | `34a2728` | Watch: ô cỡ chữ quay lại, giờ chỉnh cỡ chữ của list (16/20/24px, pill giữ nguyên) |
| THEATER-140 | `47a52ab` | Watch: học hết thì hiện thẻ xong trên video (All caught up / Back in a moment / Daily limit + nút Study N more today) như các chế độ khác |
| THEATER-141 | `5094fc2` | Watch: thay viền chảy bằng giọt rơi giữa video + gợn sóng, nảy lên bay vào pill; pill đầy dần từ dưới lên khi giọt tới |
| THEATER-142 | `9212028` | Watch: giọt rơi ở chỗ ngẫu nhiên trên video; học hết thì video dừng, ẩn list, chỉ còn thẻ xong, tự quay lại khi có câu đến hạn |
| THEATER-143 | `8291952` | Interpreter cũng có thẻ học xong / Back in a moment như Watch (dừng video, ẩn phụ đề) |
| THEATER-144 | `dcb4c35` | Watch: học xong vẫn giữ ô list (bảng tối rỗng); giọt nảy lên rồi thành dòng chảy (đầu dày, đuôi thon) vào pill |
| THEATER-145 | `f46f936` | Watch: bỏ nảy và gợn sóng; giọt hiện dần ở chỗ ngẫu nhiên rồi chảy thành dòng vào pill |
| THEATER-146 | `73a3be7` | Watch: học xong thì video đen, thông báo nằm trong ô list (cao bằng video); Interpreter vẫn ở giữa màn |
| THEATER-147 | `b5077ac` | Watch: dòng chảy đi ngay không chờ; pill đầy dần từ phía dòng chảy đi vào rồi lan ra |
| THEATER-148 | `5eb90a4` | Watch: sửa dòng chảy rơi vào pill câu kế tiếp (list cuộn); giờ bám đúng pill câu vừa chấm |
| THEATER-149 | `1869dda` | Watch/Interpreter: màn học xong chờ dòng chảy và pill đầy xong, rồi list/video mờ dần và thông báo hiện dần |
| THEATER-150 | `d4ca148` | Interpreter: màn học xong cũng chờ hiệu ứng chấm cuối xong rồi mờ dần/hiện dần như Watch |
| THEATER-151 | `b8f7d16` | Watch: khi pill khuất (chữ to), dòng chảy vào phần câu còn thấy và cả câu loé xanh/đỏ rồi về bình thường |
| THEATER-152 | `df50850` | Watch: cả câu đổi xanh/đỏ trong lúc pill đầy, về bình thường cùng lúc pill đầy xong |
| THEATER-153 | `4685e8c` | Watch: dòng chảy tới thì màu tràn đầy cả khung câu (lan từ chỗ chảy vào) rồi mờ về bình thường; pill giữ màu, chữ không đổi màu |
| THEATER-154 | `4178919` | Watch: pill và khung câu đầy cùng một vòng màu lan từ chỗ chảy vào (đồng bộ); bỏ nảy pill |
| THEATER-155 | `1c51abf` | Nhãn nghĩa khi trỏ vào từ: bong bóng trắng chữ đậm 15px (như extension), rõ trên nền tối |
| THEATER-156 | `b02d02f` | Nhãn nghĩa: nền sáng thì bong bóng tối, nền tối/theater thì bong bóng trắng |
| THEATER-157 | `deedf8d` | Nhãn nghĩa: khoảng quanh chữ đều 12px bốn phía (app + extension 1.6.63) |
| THEATER-158 | `c01b6f6` | Nhãn nghĩa: khoảng quanh chữ 8px (app + extension 1.6.64) |
| THEATER-159 | `2ae8464` | Nhãn nghĩa: khoảng quanh chữ 10px (app + extension 1.6.65) |
| THEATER-160 | `37d3b57` | Nhãn nghĩa: khoảng quanh chữ 12px (app + extension 1.6.67) |
| THEATER-161 | `ca0c352` | Bật tắt pinyin/nghĩa hoặc đổi cỡ chữ: câu đang học luôn ở trong tầm mắt trong list |
| THEATER-162 | `da004a5` | Giọt màu Again/Good vẫn chảy vào list khi câu vừa chấm đã trôi khỏi tầm mắt (chảy vào mép list phía có câu) |
| THEATER-163 | `9889217` | Watch: trả lại phụ đề trên video, có nút bật/tắt (mặc định bật); bật thì giọt màu chảy từ phụ đề vào ô giờ, tắt thì chảy từ video |
| THEATER-164 | `9cd0d55` | Dòng chảy từ phụ đề về đúng chỗ như khi không có phụ đề (ô giờ hoặc mép list), rồi loang ra dòng và tô ô giờ giống hệt |
| THEATER-165 | `d25fd68` | Câu đã chấm (xanh/đỏ) không còn bị phát lại do loop hay lặp câu đang hiện |
| THEATER-166 | `2954f0c` | Xoá câu đang học: nhảy ngay sang câu chờ học tiếp theo, không còn quay lại câu phía trên |
| THEATER-167 | `24e19f5` | Dòng chảy từ phụ đề lấy giọt theo từng dòng chữ, đúng bề rộng chữ của dòng đó (không còn giọt từ chỗ trống cạnh dòng ngắn) |
| THEATER-168 | `2e8c989` | Giọt theo từng dòng chữ nhưng dày đặc (ít nhất 72 giọt, nhiều hàng mỗi dòng) nên gom lại thành một dòng chảy liền như trước |
| THEATER-169 | `3f8a2b6` | Dòng chảy lại lấy cả khung phụ đề; các dòng phụ đề được cân cho dài gần bằng nhau nên khung vừa khít, không còn dòng 1 dài dòng 2 ngắn |
| THEATER-170 | `2fd1148` | Bỏ cân dòng phụ đề: dòng giữ độ rộng tự nhiên; dòng chảy lấy cả khung phụ đề |
| THEATER-171 | `d0638dc` | Cách mới: cả khung phụ đề nhuộm xanh/đỏ, rút màu về một điểm ở mép phía list, từ đó một dòng chảy (như khi không có phụ đề) về ô giờ; xoá code giọt cũ |
| THEATER-172 | `6a51242` | Màu chạy theo từng dòng phụ đề: dòng A rồi thu nhỏ/nở ra theo bề rộng dòng B, gom về cuối dòng cuối phía list rồi bay thành một dòng chảy |
| THEATER-173 | `33d6ecd` | Trả lại hiệu ứng chất lỏng gom từ phụ đề (giọt dính phủ khung phụ đề, về đích như dòng chảy thường); bỏ kiểu nhuộm theo dòng |
| THEATER-174 | `5d89ddb` | Chất lỏng gom từ phụ đề theo A/B: giọt phủ dòng A, thu nhỏ (A rộng hơn) hoặc nở ra (A hẹp hơn) theo dòng B, rồi gom lại bay về đích |
| THEATER-175 | `0608c16` | Sửa: chất lỏng phủ đúng khung sub của câu vừa chấm (trước đó khung đặt theo câu kế tiếp nên giọt bị cắt) |
| THEATER-176 | `205aafe` | Trả lại chất lỏng gốc, gom từ khung sub của câu B (câu hiện ra sau khi chấm); bỏ logic A/B |
| THEATER-177 | `5ccdf26` | Câu A tan thành chất lỏng: chữ câu vừa chấm mờ dần trên chất lỏng gom từ khung của nó, câu B hiện ra sau |
| THEATER-178 | `165fe89` | Chất lỏng gom từ khung tràn viền, bao trùm cả câu A và câu B (rộng hơn mỗi bên 8px); bỏ kiểu chữ A tan |
| THEATER-179 | `bb9fb2d` | Một kiểu dòng chảy duy nhất: có sub thì chảy ra từ sub, không sub thì từ video; chảy liên tục đến khi hàng và pill đầy mới rút; bỏ chất lỏng gom |
| THEATER-180 | `b9daf47` | Dòng chảy nhiều nước như cũ (đợt nước 3 lớp), bơm liên tục từng đợt đến khi hàng và pill đầy mới dừng |
| THEATER-181 | `3543096` | Chất lỏng gom như bản có sub cũ nhưng chỉ từ một vùng nhỏ (tối đa 120×40px) trên sub, hoặc trên video khi không có sub; bỏ dòng bơm |
| THEATER-182 | `6a12966` | Vùng gom to hơn (180–280 × 60–100px) và ngẫu nhiên: kích thước, hình, độ nghiêng, vị trí, giọt rải ngẫu nhiên to nhỏ khác nhau |
| THEATER-183 | `5c1a0e0` | Giọt đều cỡ, đi ngay theo đường cong mượt không chờ gom đủ; vùng nhỏ hơn (120–180 × 44–64px), vẫn ngẫu nhiên hình và chỗ |
| THEATER-184 | `2b636c0` | Giọt lại to nhỏ ngẫu nhiên, nhỏ hơn (tối đa 22px); vùng ban đầu nhỏ và ngẫu nhiên (60–170 × 28–56px); vẫn đi ngay |
| THEATER-185 | `66a8f4b` | Chất lỏng chảy theo đường cong của dòng chảy không-sub cũ và bám theo pill khi list dịch chuyển, nên luôn về đúng đích rồi mới đổ màu |
| THEATER-186 | `6200e27` | Không vồng lên cao nữa: mỗi lần chấm dòng chảy cong ngẫu nhiên nhẹ về đích, từng giọt lệch nhau một chút cho tự nhiên; vẫn bám pill |
| THEATER-187 | `f5af491` | Chỉ một dòng chảy mảnh liền mạch (36 giọt nối đuôi từ một điểm nhỏ ngẫu nhiên), không đứt, không ồ ạt; vẫn cong ngẫu nhiên và bám pill |
| THEATER-188 | `b1420f6` | Bỏ dòng chảy: chấm là một cây búa to cỡ cán cờ, Good (✓ xanh) từ phải, Again (✕ đỏ) từ trái, đập 1 phát vào câu (sub hoặc hàng trong list) cho văng ra, rồi hàng và pill đổ màu |
| THEATER-189 | `1386c43` | Búa thật hơn (đầu thép có móc, cán gỗ, tay cầm xanh/đỏ), đập vào chính video YouTube (video giật, loé màu, vòng sóng); list không bị đập, chỉ đổ màu hàng và pill |
| THEATER-190 | `65dd196` | Búa đập ngay (hiện sẵn tư thế giơ, chạm sau 0,12 giây, tắt sau 0,4 giây), không bay vào, không rung video |
| THEATER-191 | `e2ce6a4` | Bỏ vòng sóng; búa để lại vết nứt như kính vỡ trên video (mỗi lần một kiểu), giữ nền loé màu |
| THEATER-192 | `e8c97c1` | Bỏ vết nứt; búa đập chỉ còn nền loé xanh/đỏ |
| THEATER-193 | `a54258a` | Câu bên list không còn tràn màu cả hàng: chỉ pill đổ màu từ giữa ra (0,36 giây) |
| THEATER-194 | `040183f` | Búa đập có lực hơn: vung nhanh dần có nhoè, chạm thì hơi bẹp rồi nảy ngược lên, tia lửa bắn ra từ chỗ đập; vẫn chạm sau ~0,12 giây, không rung |
| THEATER-195 | `9447b9b` | Pill không còn hiệu ứng: đúng lúc búa chạm thì đổi màu xanh/đỏ bình thường; xoá code đổ màu cũ |
| THEATER-196 | `0a72d75` | Búa đập chỗ ngẫu nhiên trên video, có khi lấn sang list tối đa 120px; góc vung hơi khác mỗi lần; vẫn Good phải, Again trái |
| THEATER-197 | `2116b81` | Búa to hơn 30% (364×156px) |
| THEATER-198 | `13d7ba7` | Kiểm tra: búa co theo bề rộng màn hình (điện thoại nhỏ lại, máy tính giữ 364px) để trên điện thoại không dồn chỗ đập về mép phải |
| THEATER-199 | `a2c4871` | Bỏ phần co búa cho điện thoại (THEATER-198); điện thoại không có Watch nên không hiện búa, pill chỉ đổi màu |
| THEATER-200 | `3a67d98` | Video tiếng Việt (cờ 🇻🇳): nút 🌐 mở hàng cờ (🌐 🇬🇧 🇨🇳 🇰🇷 🇯🇵, không chữ), nhớ theo bài; bản dịch sang ngôn ngữ đã chọn là dòng chính, câu gốc nhỏ bên cạnh; hộp import có cờ vẫy gợi ý ngôn ngữ của video (extension 1.6.69 gửi ngôn ngữ video) |
| THEATER-201 | `203a007` | Watch: sub và bản dịch chung 1 ô, bản dịch xuống dưới (màu xanh như list); búa chỉ đập trong video, đỏ thiên bên trái, xanh thiên bên phải |
| THEATER-202 | `5f7b464` | Bản dịch dưới sub trong Watch: màu trắng, cỡ chữ cùng tỉ lệ như Interpreter (video hẹp: 17/20/24px thay vì 13/17/21px) |
| THEATER-203 | `332489d` | Kiểm tra: nút cờ dịch (video tiếng Việt) không còn tắt sáng khi bấm nút khác; menu cờ đóng khi vẽ lại theater; nhận diện tiếng Việt chỉ tính một lần cho mỗi bộ câu |
| THEATER-204 | `0e7dcf4` | Video tiếng Việt: nút 🌐 ở trang list (dưới video) cũng mở hàng cờ, dùng chung lựa chọn với theater; mỗi câu hiện bản dịch sang ngôn ngữ đã chọn bên dưới |
| THEATER-205 | `80120a2` | Tạm dừng thay vì dừng hẳn: mở ô sửa thẻ, ô ＋, popup từ, phát âm từ hay hộp thoại khi video đang chạy chỉ tạm dừng; đóng hết là video tự chạy tiếp (mọi mode, cả trang list); video đang dừng sẵn thì giữ nguyên |
| THEATER-206 | `9405f0c` | Interpreter với video tiếng Việt: mặt trước là chính clip tiếng Việt (không TTS, không dịch ngược sang Việt), dừng ở cuối câu; Show hiện sub và đọc câu theo ngôn ngữ đã chọn |
| THEATER-207 | `8e25be1` | Video tiếng Việt: gộp Watch và Interpreter, nút sub chuyển đổi (bật = Watch, tắt = Interpreter) có animation video phóng to/thu nhỏ, list trượt ra/vào; ẩn công tắc mode trên thanh trên |
| THEATER-208 | `fbaa7fb` | Đổi tên mode Watch thành YouTube (nút mode, README) |
| THEATER-209 | `3ac74e7` | Animation chuyển YouTube/Interpreter mượt hơn: video đẩy/kéo list, sub đổi cỡ theo, thanh trên đứng yên, các nút dưới trượt chỗ (loop thu/phóng) thay vì mờ dần |
| THEATER-210 | `81205ef` | Búa to hơn (448×192px); chỗ đập luôn chọn sao cho lúc chạm cả búa, kể cả cán, nằm trọn trong màn hình |
| THEATER-211 | `a807de6` | Búa đập chậm lại: lấy đà lùi một chút rồi mới vung, chạm sau 0,36 giây, cả cú 1 giây |
| THEATER-212 | `45a16b7` | Thanh nút dưới video cân lại: sub, 🌐 · Easy, 125% · 拼, loop |
| THEATER-213 | `e00f051` | Thanh nút dưới video gom theo việc: một viên chung (sub, 拼, 🌐) · Easy, 125% · loop riêng một viên |
| THEATER-214 | `58d4ab4` | Mọi bài YouTube: nút 🌐 (trong theater và ngoài list) chọn ngôn ngữ dịch bằng hàng cờ, trừ ngôn ngữ của bài; bài khác ưu tiên 🇬🇧 rồi 🇻🇳, bài English ưu tiên 🇻🇳 |
| THEATER-215 | `95861fe` | Bỏ chia cụm: thanh nút dưới video về một hàng như trước (giữ thứ tự sub, 拼, 🌐, Easy, 125%, loop), cách nhau 4px |
| THEATER-216 | `343292d` | Thanh nút dưới khi đổi YouTube/Interpreter: cả hàng di chuyển như một khối, loop gập lại/mở ra để các nút bên cạnh trượt theo, không còn mờ dần |
| THEATER-217 | `085989a` | Điện thoại luôn là Interpreter kể cả khi trình duyệt đã lưu chế độ YouTube (như giả lập điện thoại trên máy tính), nên câu dài nằm gọn trong khung sub và cuộn được |
| THEATER-218 | `05fc6f3` | Điện thoại: thanh nút gọn hơn, cỡ chữ và tốc độ chỉ hiện số (100%, 1x) không icon; nút tròn về đủ 36px, cách nhau 4px |
| THEATER-219 | `850aab3` | Extension 1.6.71: cài đặt độ dài khi import YouTube (3, 5, 10, 15, 30 phút đầu hoặc cả video), chỉ lấy sub bắt đầu trong đoạn đó |
| THEATER-220 | `db2c2ef` | Extension 1.6.72: cắt theo câu trọn (lấy dư tối đa 1 phút để hết câu, không có thì lùi về câu trọn gần nhất); 3 phút đổi thành 2 phút |
| THEATER-221 | `2ce1c0e` | Video tiếng Việt: mặt sau Interpreter như theater thường (hiện chữ và phát lại câu từ video), không đọc tiếng Anh nữa; mặt trước vẫn là video tiếng Việt với chữ che |
| THEATER-222 | `f33d7ed` | Video tiếng Việt: Show khi câu đang phát thì phát tiếp tới hết (không cắt, không phát lại từ đầu), câu đã dừng thì phát lại; theo luật chung front/back cùng tiếng |
| THEATER-223 | `dd003ab` | Interpreter: câu không lấy được bản dịch (máy dịch từ chối hoặc quá 8 giây) thì mặt trước phát câu từ video (chữ vẫn che), không còn im lặng; Show thì phát tiếp |
| THEATER-224 | `960f0ae` | Theater: bản dịch tự gõ nhiều dòng hiện đúng từng dòng (trên video, trong danh sách), không còn bị dồn thành một dòng dính chữ |
| THEATER-225 | `bb890e5` | Theater: YouTube sẵn sàng muộn vẫn phát đúng thứ đang cần (câu ở mặt sau đã Show, hoặc câu không có bản dịch ở mặt trước); bấm nghe lại câu không có bản dịch thì phát video ngay, không chờ dịch lại; extension 1.6.86: hộp thẻ hết thẻ thì không còn nút 0 cards |
| THEATER-226 | `d2c4b14` | Interpreter/YouTube: ô dịch của câu chỉ là nghĩa một từ ("linh hoạt" lọt từ notes vào) thì bỏ qua, hiện và đọc bản dịch máy; notes chỉ được nhặt làm bản dịch khi dài tương xứng với câu |
| THEATER-227 | `bb52ff3` | Sửa lỗi Interpreter đang đọc câu thì nhảy lùi sang câu trước: chỉ nhắc YouTube phát khi thật sự cần phát (không phải lúc mặt trước đang đọc hay bạn vừa dừng); mặt trước không bao giờ theo video lùi về câu trước, video lạc đoạn thì dừng lại |
| THEATER-228 | `2306104` | Búa hiện và đập cùng lúc: không còn hiện sẵn rồi lấy đà, vung xuống ngay và chạm sau 0,12 giây, loé + tia lửa đúng lúc chạm; cả cú 0,7 giây (theater và Speaking) |
| THEATER-229 | `fc268fb` | Mỗi câu phát trọn từ đầu đến cuối (lặp, Interpreter mặt sau, hay chạy tiếp) +1 lần nghe; thanh 🎧 |
| THEATER-230 | `60dd15a` | Thanh 🎧 hiện trong theater (bên cạnh 🆕⏳✅ ở thanh trên) và đếm thật (trước đó không đếm vì theater chạy ngoài nhóm học); Interpreter chỉ đếm sau khi hiện câu |
| THEATER-231 | `65abc33` | Thanh 🎧 ra góc trên bên trái video (nền tối mờ), không nằm chung hàng 🆕⏳✅; Interpreter không thấy video thì nằm dưới hàng đếm |
| THEATER-232 | `cd595e5` | Trái tim ở góc video đầy dần từ dưới lên có mặt nước gợn sóng, màu xanh → vàng → cam → đỏ khi đầy, có vệt bóng; hồi máu mỗi lần nghe |
| THEATER-233 | `e52c38f` | Trái tim kiểu pixel 8-bit (viền sáng, ô vuông), đầy dần từng hàng từ dưới lên, xanh → đỏ, ô bóng trắng khi gần đầy; số "100 ✓" xanh sáng trên nền tối |
| THEATER-234 | `3ae7da8` | Bản dịch đổi xanh lá → xanh dương (editor, ☰ Full, list theater) |
| THEATER-235 | `2efd0be` | List YouTube: notes của câu hiện dưới câu (màu chữ thường, cỡ bằng bản dịch) |
| THEATER-236 | `0c4b277` | Câu cuối video: lặp lại như câu khác hoặc dừng ngay trước khi hết, không hiện màn End/mũi tên của YouTube |
| THEATER-237 | `1421dcc` | List toolbar's join icon drawn like the theater's (text ink, round joins) and its 🌐 flag centred as in the theater |
| THEATER-238 | `82a9cc0` | Playing row in the list keeps the normal translation colour |
| THEATER-239 | `a67a29d` | List YouTube: Notes có chấm đầu dòng + chữ đậm như bên trong; pinyin/câu/dịch/notes cùng giãn dòng 1.5 (14/22, 17/26, 20/30), cách nhau 4px |
| THEATER-240 | `a857ebd` | Phụ đề trên video (Interpreter/YouTube): câu, dịch, pinyin cùng giãn dòng ~1.4 ở mọi cỡ, câu–dịch cách 8px |
| THEATER-241 | `cf23bbd` | List YouTube: khoảng cách câu–dịch–notes đều nhau (~12px), lề trên dưới khớp, lệch tối đa 2px ở cả 100/125/150% |
| THEATER-242 | `0657872` | List YouTube: lề trên, khoảng câu–dịch–notes và lề dưới bằng nhau (12/13/14px theo cỡ); dòng một dòng có lề dưới riêng tính theo pill |
| THEATER-243 | `90cf46f` | Danh sách theater: câu đang phát tự cuộn mượt lên sát mép trên danh sách (trước đây ở giữa) |
| THEATER-244 | `f08f7aa` | Rating keeps the list on the next line while the player is still seeking (no jerk on the first rate) |
| THEATER-245 | `bf1ca2d` | Task: chấm câu cuối thì list YouTube giữ đủ các câu đã chấm thêm 1,2 giây rồi mới đi tiếp (trước đây đóng ngay); Easy/Medium/Hard: xoá một câu không làm đoạn Medium/Hard mất tiến độ (cả khi đoạn bị chia lại), Medium và Hard không còn dùng chung tiến độ khi trùng câu |
| THEATER-246 | `51186b2` | List YouTube: bấm vào câu mở popup sửa câu; bấm pill giờ mới phát từ câu đó (điện thoại: chạm chọn, chạm 2 lần mở popup, pill phát) |
| THEATER-247 | `be88e5d` | Chọn bản dịch (🌐) trong theater của Today's Start (trộn nhiều bài) giờ hoạt động; trước đó bấm cờ không có tác dụng |
| THEATER-248 | `310ffef` | Easy/Medium/Hard tách riêng như 3 bài: tiến độ và xoá riêng từng mức, notes/từ dùng chung; mức xoá hết thẻ hiện ✓ và bị khoá |
| THEATER-249 | `b7cbb36` | Interpreter: bấm Show video hết mờ mượt trở lại (quy tắc opacity đã đè mất hiệu ứng chuyển) |
| THEATER-250 | `cfd76bb` | Sửa notes/bản dịch ở Medium/Hard không còn mất khi đổi mức |
| THEATER-251 | `ebd7b6e` | Phụ đề riêng của YouTube bị tắt hẳn ở mọi trình phát (theater dùng chung trình phát chính trước đây thiếu cc_load_policy; giờ tắt lại mỗi lần video chạy/nạp) |
| THEATER-252 | `45191d7` | Nút loop của theater dùng chung công tắc 🔁 Loop với các mode khác, và hiện cả trong Interpreter (câu đã hiện chỉ lặp khi bật) |
| THEATER-253 | `3af77e5` | Nút loop của theater về lại chỗ cũ ở hàng nút dưới video (cả Interpreter) |
| THEATER-254 | `b8ad565` | Hàng 🆕⏳✅ cao 40px, cách 8px như Speaking; trên điện thoại nằm giữa thay vì dồn phải |
| THEATER-255 | `ba6026e` | Chấm đầu dòng trong Notes ở danh sách câu theater nằm giữa chữ thường của dòng, mọi cỡ chữ (100/125/150%) |
| THEATER-256 | `d2a5cc5` | Theater không còn lỗi khi bài không có dòng video nào (chặn an toàn) |
| THEATER-257 | `5876fa1` | Gộp dòng: Medium 10 s, Hard 15 s (trước 15 s/30 s); bài đã gộp kiểu cũ tự gộp lại khi mở, giữ tiến độ |
| THEATER-258 | `ab5196d` | Gộp dòng: Hard 20 s (Medium vẫn 10 s) |
| THEATER-259 | `1bd44a9` | Gộp dòng chỉ còn 2 cấp: Normal (từng dòng) và Advanced (đoạn 10 s), bỏ Hard; máy tính hiện chữ, điện thoại 1 gạch/2 gạch; bài Medium/Hard cũ tự chuyển sang Advanced, giữ tiến độ |
| THEATER-260 | `917252a` | Dọn code gộp dòng: một độ dài đoạn duy nhất (10 s), bỏ bảng độ dài theo cấp |
| THEATER-261 | `082a053` | Ô Normal/Advanced thành nút vuông chỉ có biểu tượng (1 gạch / 2 gạch) ở mọi nơi, máy tính như điện thoại; hết mất chữ |
| THEATER-262 | `adde695` | Extension 1.6.92: video có transcript không còn báo không có phụ đề: đọc khung Transcript (cả kiểu mới "In this video"); ngôn ngữ video không bị nhận nhầm thành Arabic khi tiêu đề là chữ Latin |
| THEATER-263 | `9cef38c` | Extension 1.6.93: lấy phụ đề xong và app đã nhận thì tab YouTube tự đóng; trên điện thoại chạm vào dòng phụ đề theater rồi vuốt lên xuống để dời (lên được cả trên video) |
| THEATER-264 | `6a624d5` | Kéo phụ đề bằng tay trên điện thoại chỉ nghe vuốt khi đang chạm vào phụ đề, danh sách dòng trong theater cuộn mượt như trước |
| THEATER-265 | `2ce5583` | Sub luôn cách mép video 8 px (bằng khoảng giữa các ô sub) khi kéo sát trên/dưới; kéo không còn nhảy lúc bắt đầu; điện thoại kéo trong vùng dưới video, không bị khuất sau video. Auto ở cờ bài YouTube mới hiện cờ đoán được thay vì quả địa cầu |
| THEATER-266 | `563a13c` | Câu cuối của bài (khi chỉ import một phần video) dừng ở cuối câu thay vì phát mãi, ▶ phát lại câu đó; xong bài vẫn giữ thanh công cụ (chọn mode, 🌐…) ở Lessons và Vocabulary; ⏳/🎉 căn giữa đều trên dưới |
| THEATER-267 | `92b206b` | Theater: mọi phím (Good/Again/E/Delete/⌘C…) chỉ tác dụng lên câu đang học, không theo chuột; xoá chạy hết hiệu ứng rồi mới sang câu sau, danh sách đứng yên; import YouTube bỏ mẩu sub thừa ("Yang,", ".") khỏi notes, dọn 1 lần cho bài cũ |
| THEATER-268 | `b64abb6` | Phụ đề: bản dịch luôn nằm trong hộp riêng, cách câu 8px, ở cả Interpreter lẫn YouTube, máy tính và điện thoại (YouTube trên máy tính trước gộp chung một hộp) |
| THEATER-269 | `edf2294` | Import YouTube kèm phụ đề thứ hai: câu dịch trùm hai dòng được chia ở dấu phẩy/chấm gần chỗ chuyển dòng (không cắt giữa cụm), dòng sau không còn trống trong khi dòng trước ôm cả hai |
| THEATER-270 | `7d6e9ba` | Điện thoại xoay ngang: video bên trái, phụ đề bên phải, nút nằm đáy video nên hiện đủ; thanh phụ đề (câu, dịch, pinyin) rộng cố định bằng vùng phụ đề (tối đa 900px) ở máy tính và điện thoại, không co giãn theo chữ |
| THEATER-271 | `7aaaa6a` | Điện thoại: phụ đề (câu, dịch, pinyin, chữ camera) nằm ngay dưới video, cách 16px, không bị đẩy xuống đáy màn hình; xoay ngang thì nằm giữa theo chiều cao video |
| THEATER-272 | `77b7a79` | Theater trên mọi máy cảm ứng (iPad dọc lẫn ngang) dùng một giao diện điện thoại, xoay không đổi kiểu; hàng nút dưới video giống máy tính (thanh tối, Aa 100%), nút tốc độ 1x lên góc phải thanh trên như máy tính, không còn nằm sau loop; phụ đề trên máy tính bảng to như máy tính |
| THEATER-273 | `c7264c5` | Điện thoại và iPad: nút sound trở lại thanh trên cạnh 1x như máy tính, bấm để nghe lại mặt trước (bản dịch khi câu còn ẩn, câu trong video khi đã hiện); thanh trên xếp cờ · số đếm · sound + 1x không đè nhau từ 320px |
| THEATER-274 | `502ec7a` | Pinyin trên từ được tô (xanh lá/xanh dương) trong phụ đề và danh sách dòng của theater cùng màu với từ đó |
| THEATER-275 | `641cd1a` | Phụ đề YouTube trên máy tính cũng để nghĩa lên trên như Interpreter (một kiểu duy nhất); đổi Interpreter ↔ YouTube dừng hẳn tiếng, không tự phát; xong bài (All caught up) bấm màn hình không phát gì nữa; chữ đọc chính tả bằng cỡ dòng nghĩa |
| THEATER-276 | `6c146c7` | Đổi Normal ↔ Advanced: dừng tiếng, không tự đọc/phát, nhảy tới thẻ đầu hàng đợi riêng của mức đó; trong task các dòng của task được học thành các đoạn của Advanced |
| THEATER-277 | `8f8f873` | Phụ đề không khung: chữ trắng viền đen, nghĩa nhỏ trên, câu to dưới; chữ đọc chính tả nằm dưới video (máy tính); Normal = đoạn 5 s (Advanced 10 s); bài tiếng Nhật hiện cách đọc kana (あ) thay pinyin; import YouTube dịch thêm sang Trung/Nhật/Hàn |
| THEATER-278 | `ed807d2` | Phụ đề về một khung sáng chung (trắng mờ 86%, chữ tối) bọc nghĩa, câu, cách đọc và chữ chính tả; lề 12px, cách nhau 8px; chữ chính tả quay lại trong khung (không đẩy video nhỏ đi); thanh chữ camera ở mọi chế độ cũng nền sáng; kana tiếng Nhật không bị tách rời |
| THEATER-279 | `609d77e` | Khung phụ đề sáng dùng kính mờ như ô tìm kiếm/cài đặt (làm mờ 24px, tăng độ tươi, góc 16px, lề 20px), chữ xám xanh dịu; thanh chữ camera cùng kiểu |
| THEATER-280 | `46c4e03` | Interpreter học bằng tai: mặt trước phát câu gốc từ video (video, câu, pinyin và nghĩa đều mờ), không đọc bản dịch nữa; Show hiện tất cả, tự chấm; YouTube và Vocabulary giữ nguyên |
| THEATER-281 | `48e27ab` | Khung phụ đề sáng thành nền đặc một màu (#f4f5f7), bỏ làm mờ nên phần câu và phần chính tả liền nhau không lệch màu; dấu chờ của chính tả nằm giữa |
| THEATER-282 | `622afe0` | Phụ đề về một khung tối chung (đen 72%, góc 12px): nghĩa và câu chữ trắng viền đen, chữ chính tả chữ trắng thường; lề trên/dưới 12px, hai bên 16px, giữa các phần 8px; thanh chữ camera các chế độ khác cũng tối, lề 12px |
| THEATER-283 | `4297326` | Bản dịch luôn theo cờ dịch: bản lưu sẵn (gõ tay hoặc phụ đề import) chỉ hiện khi đúng ngôn ngữ cờ, khác thì dùng dịch máy sang ngôn ngữ đó; bài chưa chọn cờ dịch tự lấy ngôn ngữ của phần lớn bản dịch đã có |
| THEATER-284 | `e6f1fec` | Bỏ Normal/Advanced: một cách học duy nhất, mỗi thẻ tự gộp thành đoạn 5–10 s tùy độ dài câu; gỡ ô chọn cấp và mọi code theo cấp |
| THEATER-285 | `3067ff3` | Viền sáng hai bên khi kéo sub lên xuống phủ cả khung, không còn từng khối riêng |
| THEATER-286 | `c9e3e28` | Interpreter máy tính: video hiện trọn, không cắt (kể cả sub cứng ở đáy), thừa chỗ thì viền đen |
| THEATER-287 | `4b79180` | Interpreter máy tính: không có dải sub thì video lại phủ kín màn hình; chỉ khi có dải mới hiện trọn hình, đổi mượt theo dải |
| THEATER-288 | `100f4bb` | Thanh sub: đệm trên 10 px, dưới 12 px để trên, giữa các phần và dưới đều khoảng 16 px tính trên nét chữ |
| THEATER-289 | `f638c6e` | YouTube chỉ để nhẩm lại câu: hiện đủ mọi dòng, không 🆕 ⏳ ✅, không lịch học, không màn xong; Good đập vỡ pill thời gian, Again gắn lại |
| THEATER-290 | `d60017d` | YouTube: pill vỡ như kính thật — nứt tỏa từ chỗ búa đập ở một đầu, mảnh tách và nghiêng nhẹ, mẻ một góc rơi xuống, vụn văng rồi rơi; Again ghép mảnh lại |
| THEATER-291 | `8bb5246` | YouTube: Good và Again đều sang dòng sau; Good tô pill xanh, Again đập vỡ pill đỏ |
| THEATER-292 | `c55af23` | YouTube: bỏ hiệu ứng nứt vỡ, Again chỉ tô pill đỏ đặc như Good xanh |
| THEATER-293 | `7eee56f` | Video có giọng khác ngôn ngữ phụ đề dùng màn chung của bài 🇻🇳 (một màn, nút phụ đề chuyển YouTube ↔ Interpreter, mặt trước là tiếng video); huy hiệu 🔊 cờ giọng ở góc cờ bài, tự nhận khi nhập qua extension |
| THEATER-294 | `672cf42` | Máy tính, khi có thanh chữ camera: thanh nút dưới video cách dòng chữ đầu của thanh bằng đúng khoảng phía trên nó (18px), video to thêm 16px, list co lại; khung mở to của thanh chữ trên điện thoại cùng cỡ chữ 17/24 như thanh |
| THEATER-295 | `8e8d06c` | YouTube không đếm số lần nghe nữa: nghe qua câu hay Good/Again đều không cộng, cờ hiện trơn không có bình nước; Interpreter vẫn đếm như cũ |
| THEATER-296 | `41b0c4b` | Bỏ THEATER-295 (hiểu nhầm): YouTube vẫn đếm số lần nghe; Again cộng 10, Good trừ 10 vào số lần cần nghe như Interpreter, không đụng lịch ôn |
| THEATER-297 | `0cd89ff` | Ghi chú trong list theater và ghi chú của từ trong Vocabulary giữ in đậm/nghiêng/gạch chân như trong ô sửa (trước đây dòng không phải gạch đầu dòng bị chuyển thành chữ trơn) |
| THEATER-298 | `0c3c201` | Phụ đề bỏ viền đen bọc chữ (nhìn lâu nhức mắt), chữ trắng trơn, giữ bóng mờ và khung tối |
| THEATER-299 | `283c6fd` | Phím S trong theater chỉ phát/dừng tiếng, không hiện câu; theater mở từ Today/All lessons dùng cờ và giọng của bài gốc (video giọng Việt phụ đề Anh vào màn chung) |
| THEATER-300 | `451674e` | Theater mở từ Today/All lessons: cách đọc tiếng Nhật, chữ phồn/giản thể, ngôn ngữ dịch và cờ thanh nghe theo cờ của bài gốc |
| THEATER-301 | `4319fac` | Màn chung trên điện thoại: nút phụ đề hiện cả ở YouTube để chuyển về Interpreter |
| THEATER-302 | `ecc9b55` | Theater (Interpreter) và Today: câu/thẻ Due và Done xáo ngẫu nhiên ngay từ đầu và sau mỗi lần chấm; câu mới theo thứ tự video |
| THEATER-303 | `7bab499` | Clip kẹt không phát (nút ⚡ chờ mãi) thì sau 2.5 s (8 s nếu đang tải) tự tua về đầu câu và phát lại như bấm tay; video bài thường cũng vậy |
| THEATER-304 | `7bab499` | Đổi Interpreter ↔ YouTube: nền sáng trượt giữa hai nút mode, cụm New/Due/Done mờ dần trượt ra/vào thay vì bật tắt |
| THEATER-305 | `95a6866` | Dấu Good/Again ở chế độ YouTube được lưu cùng câu: còn sau khi tải lại và đồng bộ, vẫn không đổi lịch ôn |
| THEATER-306 | `d8030b1` | Chuyển YouTube ↔ Interpreter xong video dừng thì nút tiếng không còn kẹt ở trạng thái đang chờ và hiện nút pause |
| THEATER-307 | `687f598` | Trong task theater luôn mở ở Interpreter; chuyển sang YouTube trong task không được lưu, ngoài task vẫn giữ mode đã chọn |
| THEATER-308 | `a5ca43f` | Interpreter: dòng đã nghe đủ (Due, Done) hỏi bằng bản dịch (hiện và đọc to, câu gốc che mờ), Show mới phát đoạn video; dòng New vẫn nghe âm thanh |
| THEATER-309 | `bd48bd6` | Theater một view (giọng video khác phụ đề, video 🇻🇳): mặt sau dừng video ở câu và đọc phụ đề bằng TTS theo ngôn ngữ phụ đề (R, nút loa đọc lại, Loop lặp, mỗi lần đọc xong tính một lượt nghe) |
| THEATER-310 | `a6f6f6a` | Nút loa của theater đổi thành 🔊/⏸ khi đang là giọng TTS (mặt sau một view, mặt trước dịch), nút YouTube đỏ chỉ cho tiếng video; vòng chạy theo giọng đọc |
| THEATER-311 | `d241888` | Theater một view: chỉ một loại tiếng, nút loa luôn là 🔊 thường; mặt sau video chạy hình (tắt tiếng) cùng TTS đọc phụ đề, S/nút loa đọc lại cả hình và tiếng, Loop lặp; rời mặt sau thì bật lại tiếng video |
| THEATER-312 | `928c53f` | Mặt sau theater một view: tốc độ TTS tự chỉnh để đọc khớp độ dài đoạn video của câu (theo tốc độ đang chọn, 0.5x–2.5x), tự học tốc độ thật của giọng trên từng máy |
| THEATER-313 | `aeddc0f` | Theater YouTube không còn bể nghe (0/20, ba chấm): thanh trên chỉ hiện cờ thường; Interpreter vẫn có bể |
| THEATER-314 | `a30c015` | Sửa THEATER-313: theater YouTube vẫn có bể nước như mặc định, chỉ ẩn phần đếm (0/20, ba chấm) |
| THEATER-315 | `a338a0a` | Mở lại theater YouTube bắt đầu ở câu đầu tiên (theo thứ tự video) còn phải học (chưa chấm hoặc đến hạn), không còn luôn về câu 1 |
| THEATER-316 | `6e7bc44` | Sửa THEATER-315: theater YouTube mở lại ở câu đầu tiên chưa từng chấm, không tính lịch ôn |
| THEATER-317 | `f311958` | Sửa THEATER-316: theater YouTube mở lại ở câu đầu tiên chưa có dấu xanh/đỏ của chính YouTube (trước lấy theo điểm Interpreter nên vẫn về câu 1) |
| THEATER-318 | `25d0956` | Nút giọng 🔊 ở góc cờ: danh sách ghi y như menu cờ (cờ + tên: 🇨🇳 Simplified, 🇹🇼 Traditional, 🇰🇷 Korean…), hiện ngôn ngữ của bài khi giọng giống phụ đề; bỏ dòng "Same as the subtitles" |
| THEATER-319 | `e99194d` | Theater một view, mặt sau đọc TTS: Space, S, nút loa và bấm vào video đều dừng/phát cả giọng đọc lẫn hình cùng lúc (trước Space chỉ dừng video, giọng vẫn đọc) |
| THEATER-320 | `35ab0db` | Phiên âm chỉ giãn những từ có phiên âm: câu tiếng Nhật toàn kana không còn bị tách từng từ khi bật あ; mép phụ đề dài mờ nhẹ 14px thay vì 24px |
| THEATER-321 | `0ecd6fa` | Danh sách theater: notes cách bản dịch đúng bằng bản dịch cách câu (trước notes sát hơn 3–4px) |
| THEATER-322 | `59789cb` | Danh sách theater (máy tính): bấm câu chưa chọn thì chọn, bấm lại câu đang chọn mới mở ô sửa; bấm chỗ khác bỏ chọn |
| THEATER-323 | `805887a` | Danh sách theater (máy tính): bấm câu khác là phát câu đó, bấm câu đang phát mới mở sửa; bỏ viền chọn trắng |
| THEATER-324 | `6963e87` | Huy hiệu giọng ở góc cờ bài YouTube bỏ icon loa 🔊: chỉ còn lá cờ nhỏ của giọng (cờ của bài khi giọng giống phụ đề), cách chọn giọng giữ nguyên |
| THEATER-325 | `695766d` | Bỏ hẳn huy hiệu giọng ở góc cờ bài YouTube (tự thêm hôm 14/12, không được yêu cầu): cờ bài như trước; giọng vẫn tự nhận khi nhập qua extension |
| THEATER-326 | `eaec584` | Xoá câu đang chọn ở YouTube sang câu kế tiếp trong video (trước nhảy về câu 1); chuyển Interpreter ↔ YouTube tự phát lại câu |
| THEATER-327 | `4afdf7e` | Xem hết mọi dòng ở YouTube: bong bóng 📖 (như 🥚) sang Vocabulary học từ của bài; học xong thành 🎬 về Lessons, mở bài tiếp theo trong theater; sửa luôn bong bóng 🥚 trên điện thoại (chạm mở Nest rồi tự đóng; bị video của trang bài che) |
| THEATER-328 | `3ed8b75` | Bong bóng 📖 hiện cả khi các dòng đã được đánh dấu hết từ trước (mở theater ở YouTube là hiện), không chỉ lúc đánh dấu dòng cuối |
| THEATER-329 | `e2e59ac` | Phụ đề trên video (máy tính): không còn cuộn hay tràn; dài quá thì cả khung thu nhỏ vừa chỗ, khung đã kéo xuống thấp thì được đẩy lên trước |
| THEATER-330 | `7652bba` | Theater hết thẻ (⏳/🎉): video luôn dừng, bấm phát cũng không chạy. |
| THEATER-331 | `bba0609` | Bong bóng 📖: bấm vào là vào học thẻ Vocabulary luôn, không dừng ở danh sách. |
| THEATER-332 | `6fa1a74` | Bong bóng 📖 chỉ cho bài đang mở: sang bài khác ở Lessons thì mất; theater trộn nhiều bài không hiện. |
| THEATER-333 | `62eaf93` | Theater: click pinyin trên một từ mở popup từ như click chữ; dịch mặc định: bài tiếng Anh → tiếng Việt, bài tiếng khác → tiếng Anh. |
| THEATER-334 | `965a690` | Ghi chú của từ lưu từ popup hiện ngay trong danh sách/thẻ, không phải chờ lần vẽ lại sau. |
| THEATER-335 | `8cd959d` | Tăng tốc: mở bài không vẽ danh sách hai lần, danh sách ẩn chỉ vẽ trước 120 dòng, nhớ kết quả tách từ (theater vẽ lại nhanh gấp đôi), oneLine nhanh hơn. |
| THEATER-336 | `a249ad6` | Danh sách theater chỉ dựng đầy đủ các dòng gần dòng đang phát, dòng xa dựng khi cuộn tới (mở/vẽ lại nhanh gấp 2–3 lần, cuộn không giật). |
| THEATER-337 | `f95e593` | Nút 📖 Vocabulary luôn có ở mọi chế độ Lessons khi bài có từ để học, không cần nghe hết video. |
| THEATER-338 | `b891596` | Notes trong list dòng của theater: danh sách đánh số giờ hiện số 1. 2. (trước bị ẩn), canh phải, chữ thẳng hàng |
| THEATER-339 | `39e2f37` | Notes trong list dòng của theater: số canh trái như mọi danh sách khác |
| THEATER-340 | `bd6b5c1` | Seen once: dòng nào video chạy qua đều được đếm (cả dòng ngắn, cả khi tab chạy nền); tooltip đổi thành 👀 x/x |
| THEATER-341 | `33b7797` | Seen once: dòng đã chấm Good/Again (cả chấm từ trước) đều tính là đã xem |
| THEATER-342 | `0655774` | Seen once chỉ tính dòng/từ đã chấm Good/Again; phát qua hay hiện lên không tính |
| THEATER-343 | `b5f8195` | Ruy băng 👀 chỉ cho bài YouTube, chỉ đếm dòng đã đánh dấu xanh/đỏ trong list YouTube; Vocabulary và bài khác không có |
| THEATER-344 | `1d826c5` | YouTube: chấm xong nhảy tới dòng chưa chấm kế tiếp (từ trên xuống), hết thì tới dòng đỏ, bỏ qua dòng xanh |
| THEATER-345 | `6088284` | Theater: dòng có dòng sau bị xóa thì dừng ở chỗ đã xóa; YouTube nhảy qua đoạn đã xóa, Interpreter dừng đúng cuối dòng |
| THEATER-346 | `97d52d7` | Mỗi dòng chỉ phát đúng đoạn của nó: nhập YouTube lưu độ dài câu từ phụ đề, bài cũ ước theo độ dài chữ; YouTube nhảy sang dòng kế, Interpreter dừng đúng chỗ |
| THEATER-347 | `5579bc2` | Notes trong list theater giữ dòng trống như trong khung sửa |
| THEATER-348 | `471c2e6` | YouTube list: chấm xong câu cuối thì nước xanh của bể dâng phủ cả màn hình rồi rút đi |
| THEATER-349 | `37e3801` | Theater: kéo phụ đề xuống, câu dài hơn mọc lên trên từ mép dưới, không còn nảy lên |
| THEATER-350 | `e695ddb` | Theater: thả phụ đề sát đáy video thì nằm yên đó, không còn bị đẩy ngược lên chỗ mặc định |
| THEATER-351 | `9f88714` | List YouTube: chấm xong câu cuối thì máy bay bay qua rải pháo giấy, thay cho nước dâng |
| THEATER-352 | `4233e57` | Máy bay list YouTube: bỏ cánh quạt đỏ ở mũi |
| THEATER-353 | `6d8a234` | Rate xong list YouTube: máy bay chở khách to đùng bay qua, rải pháo giấy |
| THEATER-354 | `f2e6877` | Máy bay chúc mừng: bỏ chữ trên thân |
| THEATER-355 | `bd9b5a0` | Máy bay chúc mừng bay nhanh hơn (3 giây) |
| THEATER-356 | `e6972de` | Máy bay chúc mừng bay qua trong 2 giây |
| THEATER-357 | `82ebd6c` | Rate xong list YouTube: hiệu ứng thiên tai như Delete đánh ngẫu nhiên khắp màn hình thay máy bay |
| THEATER-358 | `25b4e90` | Thiên tai chúc mừng: mỗi cú đánh nổ thành quả cầu lửa, sóng xung kích, tia lửa, khói |
| THEATER-359 | `de13b66` | Thiên tai chúc mừng: vụ nổ dịu mắt, không lóe trắng |
| THEATER-360 | `d97f70a` | Thiên tai chúc mừng: nhanh hơn, đánh dồn trong 1 giây |
| THEATER-361 | `820ca4f` | YouTube: đánh dấu xong dòng cuối thì vỗ tay 👏 thay cho thiên tai |
| THEATER-362 | `9d66b2c` | Bản dịch: bài có sẵn thì bật sẵn, bài chưa có thì tắt (không tự dịch); bật/tắt nhớ theo từng bài |
| THEATER-363 | `62d6323` | Dọn code: hiệu ứng chấm (`hammerFlash`) bỏ khối lồng thừa; không đổi gì khi dùng |

Hàm chính: `openWatch`, `closeWatch`, `syncTheater`, `paintWatch`, `watchPrefChanged`, `syncWatchPills`, `paintWatchList`, `paintWatchLine`, `paintWatchCounts`, `watchQueueSync`, `watchTick`, `watchSeek`, `watchDelete`, `watchArm`, `watchGrade`, `watchToggle`, `pinyinLine`, `watchLineHtml`, `watchLineTr`, `mtFill`, `preloadTranslations`, `rowTr`, `cabinSay`, `cabinReveal`, `watchTranslation`, `watchPrefs`, `leaveTheater`, `theaterWanted`, `theaterScene`, `THEATER_SCENES`.

---

## Học từ (Vocabulary)

### FLASH: Flashcard
| Mã | Commit | Là gì |
|---|---|---|
| FLASH-1 | `961cf80` | Thẻ lật 3D hai mặt (V1) |
| FLASH-2 | `16a2b79` | Không khung, không lật; 15 kiểu trình bày có chữ trang trí (báo, note, chat…) |
| FLASH-3 | `149e839` | Chữ to hơn; nút ở đáy màn hình cả trên máy tính |
| FLASH-4 | `e229a04` | Không chữ trang trí; mặt trước là đồ vật vẽ (biển, cốc, bóng bay…); font ngẫu nhiên khoảng 55 kiểu |
| FLASH-5 | `71aff22` | Chỉ font dễ đọc; font riêng cho chữ Latin và chữ châu Á |
| FLASH-6 | `a73c2d6` | Khoảng một nửa số lần, mặt trước là câu của từ với từ đó bị khoét thành chỗ trống |
| FLASH-7 | `a467d7c` | 4 kiểu mặt trước ngẫu nhiên: chỉ từ (tự đặt câu), câu khoét từ, cụm từ kết hợp khoét từ, câu bài khác khoét từ |
| FLASH-8 | `345b333` | Thẻ có chỗ trống không đổi mặt: Show điền từ vào chỗ trống và thêm nghĩa, notes ngay dưới |
| FLASH-9 | `4fbb485` | Không nhảy khi Show: chỗ trống rộng đúng bằng từ, chỗ của nghĩa giữ sẵn (ẩn) |
| FLASH-10 | `2334974` | Bỏ kiểu cụm từ (cắt câu, …): câu luôn hiện đủ |
| FLASH-11 | `298b2dd` | Câu từ thế giới (Tatoeba, Wikipedia) cho mặt trước khoét từ, lấy trực tuyến từng từ, giữ ít trong trình duyệt |
| FLASH-12 | `682fb3a` | Câu thế giới không giới hạn: mỗi lần một câu chưa gặp, hết thì lấy trang tiếp; mặt trước câu thế giới ra nhiều hơn |
| FLASH-13 | `f9e5447` | Câu thế giới tương tác như câu thường (tra từ, bôi đen, Shift tạo từ kèm câu đó); cỡ chữ bằng câu khoét từ |
| FLASH-14 | `e63c4d7` | Câu thế giới đúng kiểu chữ của bài (giản thể hoặc phồn thể, không lẫn) |
| FLASH-15 | `0be97d4` | Câu thế giới ngắn, dễ trước (trừ điểm số, ngoặc, ngày tháng); thiếu câu ngắn thì lục thêm trang |
| FLASH-16 | `aa2c3d6` | Một kiểu mặt trước: câu khoét từ từ kho chung (câu gốc, bài khác, Tatoeba, Wikipedia, ví dụ Google); bỏ kiểu chỉ từ; notes khối riêng khi Show |
| FLASH-17 | `032d080` | Show: từ làm chữ chính (pinyin trên đỉnh, nghĩa dưới) trên câu, như Podcast; chỗ giữ sẵn, không nhảy |
| FLASH-18 | `69bd6b4` | Bỏ thanh cuộn xanh bên thẻ và kiểu trình bày có dấu ngoặc kép |
| FLASH-19 | `d2ecc93` | Bỏ mọi khung/đồ vật (biển, cốc, giấy note, bảng…), không nghiêng: chữ trên nền màu như Podcast |
| FLASH-20 | `7a65374` | Mặt trước "nghe": cảnh động của Podcast + đọc riêng từ (khoảng 1/3 thẻ); Show như thường, cùng chỗ |
| FLASH-21 | `3d664c3` | Notes không lặp câu ví dụ đã lưu; chữ tự thu nhỏ cho vừa màn, thẻ không cuộn |
| FLASH-22 | `eec36a0` | Pinyin câu khi Show (như Podcast); rê chuột ra pinyin, tra từ trên câu; thẻ vừa khít màn, trang không cuộn |
| FLASH-23 | `28ea965` | Câu + notes một khối căn giữa, thẳng lề trái (từ chính vẫn căn giữa); bỏ gạch ngang; khoảng cách đều |
| FLASH-24 | `0d97ce3` | Mặt trước chỉ có câu, căn giữa; không giữ chỗ cho mặt sau nữa |
| FLASH-25 | `097877f` | Show: câu thế giới đi kèm câu gốc của từ; nút loa đọc đúng các câu đang hiện |
| FLASH-26 | `2694b69` | Câu gốc YouTube phát clip thật sau câu thế giới (lỗi thì đọc), có mốc giờ bấm nghe lại; ô sửa có đủ câu gốc |
| FLASH-27 | `2f9ce91` | Khoảng cách đều giữa từ, câu, câu gốc, notes (theo cỡ chữ thẻ) |
| FLASH-28 | `a3e9ca1` | Hàng nút kiểu Podcast cả trên máy tính; thẻ nghe Show không còn khoảng trống; click ra ngoài khung sửa từ là lưu |
| FLASH-29 | `f43aa2a` | Cảnh nào của thẻ nghe cũng có chuyển động (thêm sóng tin nhắn, đèn bộ đàm, sọc TV, micro) |
| FLASH-30 | `0798d15` | Bỏ đèn sáng/tắt và sọc TV trôi; tin nhắn, bộ đàm, TV chỉ nhấp nhô nhẹ |
| FLASH-31 | `86a52b8` | Cỡ chữ câu trung bình (32–40 px, phone 22–26); chỉ thu nhỏ khi thật sự không vừa màn, tối thiểu 24/20 px |
| FLASH-32 | `6e8c088` | Mọi câu tiếng Trung ở mặt sau đều có pinyin viết sẵn (cả notes); bỏ pinyin khi rê chuột ở thẻ |
| FLASH-33 | `2248a51` | Thêm nguồn câu: Leipzig, Wiktionary, Wikiquote, Wikisource, Wikinews, Free Dictionary, Hacker News, Reddit |
| FLASH-34 | `2248a51` | Mặt sau chỉ 4 cỡ chữ: pinyin, từ chính, nghĩa, mọi câu |
| FLASH-35 | `1acf767` | Chỗ trống flashcard cũng gạch chân mảnh như Speaking |
| FLASH-36 | `cc9a4dd` | Thẻ nghe đọc một câu ngẫu nhiên của thẻ (giọng đọc hoặc clip YouTube), có thanh chạy như Podcast |
| FLASH-37 | `bc52269` | Câu YouTube hiện trọn dòng như clip phát; lặp âm thanh: câu đọc rồi clip rồi lại từ đầu; nghĩa không dính sát từ (khoảng theo cỡ chữ) |
| FLASH-38 | `26a1cb8` | Pinyin của từ chính kiểu ruby: từng âm nằm sát trên từng chữ |
| FLASH-39 | `197a1c6` | Câu gốc chỉ tô vàng từ đang học (từ khác chỉ đổi màu chữ); hiragana kiểu ruby cho từ tiếng Nhật |
| FLASH-40 | `8064cf8` | Nghĩa to hơn câu 4 px; các khối câu chung line-height 1.4 cho khoảng cách nhìn đều; ⌘C copy đủ các câu đang hiện |
| FLASH-41 | `32271f0` | Gọn lại như trước: line-height 1.25, khoảng giữa các khối 0,6 cỡ chữ |
| FLASH-42 | `7826755` | Thẻ là cả câu dịch (A → B) luôn ra mặt Podcast: cảnh động, đọc cả câu; Show hiện câu và nghĩa |
| FLASH-43 | `5b0a629` | Mỗi câu trên flashcard có pill phát: giờ (YouTube) hoặc ▶/⏸; vòng chạy trên pill của câu đang phát |
| FLASH-44 | `b62d155` | Chưa lật thì ← →, Return, nút Again/Good đều lật trước, lần sau mới chấm |
| FLASH-45 | `5f66b6a` | Pill của mọi câu nằm đầu dòng pinyin (không có pinyin thì đầu dòng chữ), không đứng riêng một dòng |
| FLASH-46 | `8873df2` | Pinyin trên notes chỉ cho phần chữ Hán, không tách chữ Việt/Anh |
| FLASH-47 | `d8b20e4` | Mặt sau: câu gốc của từ lên trên câu thế giới/bài khác |
| FLASH-48 | `563502d` | Mặt trước không tô màu lookup các từ đã có, chỉ hiện sau khi lật |
| FLASH-49 | `f6831ed` | Bỏ FLASH-47: câu ở mặt trước luôn ở trên cùng khi lật, các câu khác ở dưới |
| FLASH-50 | `1260029` | Câu, nghĩa, notes, pinyin luôn 4 màu khác họ nhau (không xanh lá/xanh dương) |
| FLASH-51 | `e17599b` | Mặt trước chỉ có Podcast hoặc đục lỗ: từ không đục được luôn ra Podcast, không hiện chữ |
| FLASH-52 | `76fd44b` | Podcast đầu tiên khi trình duyệt chặn tiếng: nút sound giật chờ, chạm đầu tiên là phát |
| FLASH-53 | `5f98cc4` | Bỏ câu thế giới (Tatoeba, Wikipedia, Reddit…): flashcard chỉ dùng câu gốc và câu trong các bài khác của bạn |
| FLASH-54 | `91183ba` | Vocabulary gom theo ngôn ngữ: trang chủ ô ngôn ngữ + banner (lấy giao diện Tests), bấm một ngôn ngữ học mọi từ của nó từ mọi bài |
| FLASH-55 | `4182897` | Trang Vocabulary lấy lại toàn bộ giao diện Tests cho học từ: lộ trình 7 bước, banner, tự tạo buổi học, Waiting for you, Results theo ngày, By lesson, Words to work on |
| FLASH-56 | `2b9ee73` | Buổi học chọn sẵn xong không chạy lại từ đầu; buổi có từ đã bị xoá tự rời Waiting for you |
| FLASH-57 | `263aa9b` | Ô sửa từ có câu gốc (sửa là sửa thẻ ở mọi nơi); ✕ khi học một ngôn ngữ ra list từ của ngôn ngữ đó; list từ đều lề |
| FLASH-58 | `7d308b7` | Ô sửa từ về lại 2 box: box chính là câu gốc có từ tô màu + nghĩa dòng dưới, rồi Notes |
| FLASH-59 | `266b0f1` | Nút ☰ Word list trên banner Vocabulary mở list từ của ngôn ngữ |
| FLASH-60 | `53fb529` | List từ có banner màu ngôn ngữ: ‹ Vocabulary để quay về, số đếm dạng chip, Study, Weak words |
| FLASH-61 | `0ce61a7` | Giới hạn mỗi ngày tính theo ngôn ngữ khi học Vocabulary (không còn x số bài); nút Study đếm theo giới hạn |
| FLASH-62 | `6c7e86d` | Box chính ô sửa từ 3 tầng: từ đậm, nghĩa xanh, câu dưới vạch kẻ (nhãn Sentence, từ nền vàng); câu trong popup cũng tô vàng |
| FLASH-63 | `bba5fa8` | Bỏ vạch kẻ và nhãn Sentence trên câu trong ô sửa từ |
| FLASH-64 | `c51a339` | Box chính ô sửa từ cân đối: chữ cách 4 mép 14px, từ/nghĩa/câu cách đều 8px |
| FLASH-65 | `7b82c37` | Ô sửa từ: từ và nghĩa sát nhau thành một cặp, câu cách ra 14px bên dưới |
| FLASH-66 | `d18b8de` | Ô sửa từ: nghĩa cách từ như một dòng thường (6px), không dính sát; câu cách 14px |
| FLASH-67 | `396ae7f` | Box chính ô sửa từ dùng đúng thông số box Notes: chữ 22/30, lề 9/14/9/16, các dòng nối tiếp không khoảng thêm |
| FLASH-68 | `d89f669` | Ô sửa từ: xuống dòng ở nghĩa = thêm nghĩa (lưu bằng dấu phẩy, hiện mỗi nghĩa một dòng) |
| FLASH-69 | `330101e` | Ô sửa từ = thẻ popup: từ to + loa, nghĩa xanh, Notes nền xám, chip từ điển (bấm thêm nghĩa), câu gốc tô vàng |
| FLASH-70 | `8d03895` | Sửa từ trong buổi chọn sẵn không nhảy thẻ; flashcard hiện mỗi nghĩa một dòng; ô sửa từ hiện câu lưu kèm từ; bỏ dấu cách đầu dòng nghĩa mới |
| FLASH-71 | `b86717d` | Mặt sau: sound phát theo thứ tự hiển thị (câu của thẻ trước, câu nơi khác sau), như copy |
| FLASH-72 | `e3bab19` | Giọng đọc: bỏ hẳn giọng vui/robot của Apple (Bubbles, Zarvox…), mặt trước nghe luôn đọc giọng ngẫu nhiên, không dùng clip YouTube |
| FLASH-73 | `5b8c6e4` | Hai từ cùng câu cách nhau ít nhất 10 thẻ (trước chỉ cấm liền nhau), cả phiên flashcard lẫn task; không đủ thẻ thì giãn xa nhất |
| FLASH-74 | `3a14adc` | Mỗi từ thêm thẻ định nghĩa và thẻ ví dụ (tất cả, mọi từ điển qua extension 1.6.29), lịch riêng; mặt trước Podcast đọc định nghĩa/ví dụ; sửa mất dấu web khi lưu bài |
| FLASH-75 | `82f583e` | Sửa: tra từ điển rỗng không còn bị lưu (extension 1.6.30 + app tra lại); tia điện chờ tiếng ở mọi lần đọc giọng máy; Notes từ web không lặp câu và tên bài |
| FLASH-76 | `c7c7911` | ☰ List hiện thẻ định nghĩa/ví dụ của mỗi từ (mở/gập, xoá riêng); extension 1.6.31 tra dạng gốc tiếng Anh, khoảng cách thẻ đều 16px |
| FLASH-77 | `0a18dc9` | Thẻ định nghĩa/ví dụ không chuyển sang Lessons (W báo rõ); Words to work on không lặp từ |
| FLASH-78 | `f7e87f3` | ☰ List thiết kế lại: mỗi từ một khối (từ trên, nghĩa/câu/notes dưới, trạng thái bên phải), thẻ định nghĩa/ví dụ hiện sẵn không cần mở |
| FLASH-79 | `d744281` | ☰ List: mọi phần trong khối cách đều 16px theo chữ thật, cả máy tính và điện thoại |
| FLASH-80 | `a9046d0` | ☰ List: cắt khoảng trống riêng cho nghĩa, câu, từng thẻ con nên mọi khoảng đều 16px; nhãn loại từ cùng bề rộng |
| FLASH-81 | `5290ec3` | Sửa: thẻ định nghĩa/ví dụ hiện ngay khi mở app, không đợi tới lần lưu bài sau |
| FLASH-82 | `8fc15c1` | ☰ List: thẻ con gọn một dòng (đệm 12px, tên từ điển bên phải), nhãn/NEW/✕ căn giữa, cách nhau 6px |
| FLASH-83 | `1c53491` | ☰ List: thẻ câu là một thẻ như các thẻ khác; Delete/← → theo chỗ trỏ (một thẻ hay cả từ); lề đều 4 phía (khối 16px, thẻ 8px) |
| FLASH-84 | `b45c65e` | ☰ List: một thang cỡ chữ (24/18/16/13) và nhịp 8px; trên điện thoại tên từ điển xuống dưới chữ |
| FLASH-85 | `5870d2a` | ☰ List nhẹ (mỗi trang ~400 dòng thẻ, dựng lại 160→56ms); từ→nghĩa 16px; bài từ web có nút ‹ ngôn ngữ để quay lại |
| FLASH-86 | `13dbb53` | Hết lag với nhiều thẻ: giãn cách câu 15s→70ms (cùng kết quả), trạng thái thẻ con không quét lại, lưu/sidebar sau khi chấm chạy sau hiệu ứng, từ điển lưu gom 15s; dọn code thừa (ESLint); levels.json được đưa lên |
| FLASH-87 | `306c8ae` | Nghĩa thuộc về câu: ☰ List gom theo từ, đầu khối chỉ có từ, mỗi thẻ câu mang nghĩa riêng; thẻ từ điển một bộ mỗi từ (giữ lịch cũ); mặt sau chỉ hiện nghĩa của chính thẻ |
| FLASH-88 | `f91fa1e` | Mặt trước đọc đúng câu mặt sau xếp đầu; mặt sau phát từ trên xuống; giọng đọc đợi sau khi dừng + báo khi không chạy; từ thêm giữa phiên ngôn ngữ hiện ngay; tô/khoét mọi lần xuất hiện của từ |
| FLASH-89 | `b40f9a5` | Không ghép câu theo chữ nữa: câu khác chỉ lấy nơi cùng từ cùng nghĩa; thẻ định nghĩa/ví dụ không kèm câu của mình; âm thanh và ⌘C theo đúng thứ tự hiển thị |
| FLASH-90 | `d7a9ff2` | Thẻ định nghĩa hiện ví dụ của chính định nghĩa đó (nếu từ điển có), đọc và ⌘C định nghĩa rồi ví dụ |
| FLASH-91 | `d12cf27` | Nhãn từ loại và đề mục trên thẻ định nghĩa không còn tra từ khi trỏ/nhấn |
| FLASH-92 | `6464b8a` | ☰ List: nhãn (sent, verb, adj…) cách chữ 8px như ô tra từ, thẻ học và extension |
| FLASH-93 | `27d3931` | ☰ List: ví dụ đứng ngay dưới định nghĩa của nó (từ điển đặt chung một cụm), ví dụ lẻ ở cuối; extension 1.6.50 giữ mọi ví dụ của từng định nghĩa |
| FLASH-94 | `edcc029` | ☰ List kiểu helper: mỗi nghĩa một khối, nhãn ngay trước chữ, ví dụ trong ô xám không nhãn (một ví dụ không chấm, nhiều ví dụ có chấm) |
| FLASH-95 | `6e9d75a` | ☰ List: bấm đúp sửa định nghĩa/ví dụ tại chỗ (giữ tiến độ), ＋ Add a meaning thêm nghĩa riêng kèm ví dụ; giữ lại khi tra từ điển lại |
| FLASH-96 | `da51058` | ☰ List: bỏ nhãn sent/word ở thẻ câu của mình |
| FLASH-97 | `243ffab` | Mỗi thẻ (định nghĩa, ví dụ, câu) là thẻ riêng: bấm vào mở popup sửa của chính thẻ đó với nghĩa riêng, chữ và ghi chú; bỏ nút thêm nghĩa chung và bấm đúp sửa tại chỗ |
| FLASH-98 | `66b6b72` | Popup phụ cho thẻ định nghĩa/ví dụ: chỉ nội dung của thẻ đó (từ, nghĩa riêng, loại + từ điển, chữ, ghi chú), không trang từ điển, không danh sách gợi ý |
| FLASH-99 | `bf57d3c` | Popup phụ gọn: chữ của thẻ không đóng khung, ghi chú ẩn sau nút ＋ Notes |
| FLASH-100 | `81b0081` | Popup thẻ con gọn: một khối (từ, loại · nguồn, chữ thẻ, nghĩa riêng), bỏ ghi chú và ô thừa |
| FLASH-101 | `5f0a154` | Nghĩa = định nghĩa, phân biệt theo ngôn ngữ: thẻ định nghĩa hỏi bằng Podcast định nghĩa hoặc đục lỗ một ví dụ của nó (ví dụ thuộc định nghĩa không còn là thẻ riêng); câu của bạn có dòng định nghĩa cùng ngôn ngữ cũng hỏi được bằng định nghĩa đó |
| FLASH-102 | `4b67849` | Nhãn từ loại trên thẻ thành nút phát định nghĩa; biển nhỏ trong cảnh Podcast (Definition/Example/Sentence); popup thẻ con như mặt thẻ, bỏ tên từ điển; popup tra từ cuộn được khi dài |
| FLASH-103 | `227ba66` | Podcast chỉ đọc định nghĩa; câu (của bạn, ví dụ, bài khác) luôn đục lỗ; bỏ biển báo; popup thẻ con giãn đều 16px |
| FLASH-104 | `1ce6cb1` | ☰ List như trang từ điển: dưới từ là nghĩa của bạn và các nghĩa tiếng Việt gợi ý (theo từ loại), rồi mới tới các thẻ; không cần bấm mở popup |
| FLASH-105 | `84ef15b` | ☰ List: phần nghĩa trong khung như các thẻ, chữ thẳng cột, cách đều 8px |
| FLASH-106 | `3ee6b9b` | ☰ List: bỏ khung nghĩa riêng; nghĩa tiếng Việt gợi ý nằm trong thẻ câu của bạn, dưới nghĩa |
| FLASH-107 | `08a1f6a` | Thêm chất liệu câu hỏi cho mọi ngôn ngữ: câu Tatoeba kèm bản dịch, đồng nghĩa/trái nghĩa, kết hợp từ (tiếng Anh), họ từ; luân phiên trong thẻ câu của bạn, không thêm thẻ |
| FLASH-108 | `d0b25a9` | Popup thẻ con: mọi phần cách nhau và cách mép đúng 16px (đo theo nét vẽ), nhãn từ loại thấp lại cân với dòng chữ |
| FLASH-109 | `9e0fd11` | Thẻ định nghĩa/ví dụ luôn có nghĩa tiếng Việt (dịch máy chính định nghĩa/câu đó) khi chưa gõ; danh sách hiện Similar/Opposite/Phrases/Family trong thẻ câu của bạn |
| FLASH-110 | `fee922d` | Từ mới thêm từ chữ của thẻ định nghĩa/ví dụ mang theo chính định nghĩa/câu đó làm câu của nó |
| FLASH-111 | `2c77858` | Soát trọn phần thẻ từ điển: bỏ tên từ điển trong danh sách, popup thẻ con gợi ý sẵn nghĩa đang hiện, README mô tả lại danh sách cho đúng |
| FLASH-112 | `785d552` | Tải sẵn và lưu cùng từ nghĩa Việt gợi ý và nghĩa dịch từng định nghĩa/ví dụ; mọi thẻ trong ☰ List mở popup nhỏ đủ nội dung khung (cả ví dụ đi kèm, câu tô màu tra được); Similar/Family bỏ tên nguồn; căn khoảng cách khung 10px |
| FLASH-113 | `060f6a7` | Chỉ lấy định nghĩa đúng ngôn ngữ của từ (định nghĩa tiếng khác chỉ giữ khi có ví dụ đúng ngôn ngữ); popup Vocabulary xếp Q trên, câu/ví dụ/ghi chú giữa, A dưới cùng, bỏ ô Notes trống |
| FLASH-114 | `aa6098c` | Popup Vocabulary chỉ còn Q và A (bỏ Notes, câu, ví dụ), chữ gợi ý Meaning; biển báo giao thông cắm xuống đất cho thẻ hỏi bằng Definition/Similar/Opposite |
| FLASH-115 | `ddea96b` | ☰ List thiết kế lại kiểu từ điển (mẫu A): đầu mục, khối nền thay gạch ngang, nghĩa theo từ loại đánh số, một ví dụ thì không chấm |
| FLASH-116 | `d47c746` | Bấm vào thẻ đã lật không mở popup nữa (E vẫn sửa); popup nhỏ Vocabulary có lại thứ tự nét chữ |
| FLASH-117 | `39e53b2` | Bỏ hẳn phần còn sót của popup lớn bên Vocabulary; mọi chỗ chỉ mở popup nhỏ kèm nét chữ |
| FLASH-118 | `a24dfd5` | Dọn code thừa của popup Vocabulary (ghi chú, câu, ô chọn nghĩa) và không tải trước trang từ điển cho flashcard nữa |
| FLASH-119 | `2d51e46` | ☰ List: chữ đầu mục 32px cân đối (cả chữ Hán), pinyin xuống dưới câu; bản dịch máy trong popup dùng font thường |
| FLASH-120 | `605113a` | Đồng bộ chữ gợi ý ô trống (cùng font pixel, cùng màu, "Meaning" thay "Type the meaning"); "Other examples" → "Examples" |
| FLASH-121 | `5bac607` | Mọi ô nghĩa trống đều ghi "Type the meaning" |
| FLASH-122 | `dd8ab90` | ☰ List: đầu mục cách đều 24px trên và dưới |
| FLASH-123 | `465f065` | ☰ List: một khoảng cách duy nhất 16px (đo trên chữ) cho mọi phần |
| FLASH-124 | `5503758` | Mặt sau: định nghĩa trước, ví dụ sau (chép, phát tiếng theo); biển báo cắm ngoài cảnh, không xuống dòng; mở popup không còn bị Backspace xóa thẻ; số thứ tự 10+ không xuống dòng; bỏ chữ rác mw-parser-output |
| FLASH-125 | `01db2cf` | Chỗ trống đục lỗ có nghĩa nhỏ ngay dưới làm gợi ý (Vocabulary và tờ Speaking) |
| FLASH-126 | `91d10b4` | Dọn CSS và code thừa của các phần đã bỏ (khối định nghĩa dài, nhãn từ loại cũ) |
| FLASH-127 | `65c9ec4` | Gợi ý nghĩa nằm ngay trên gạch chỗ trống (kiểu A), gạch dài vừa nội dung |
| FLASH-128 | `e43b0ca` | Bấm/chạm vào chữ chính hoặc nghĩa ở mặt sau mở popup sửa |
| FLASH-129 | `82c9c96` | Mặt sau quá dài (đã thu chữ nhỏ nhất) thì bắt đầu từ trên và cuộn trong thẻ |
| FLASH-130 | `089a9d8` | Thẻ định nghĩa/ví dụ: dòng nghĩa là nghĩa của từ, bản dịch nằm dưới định nghĩa; biển báo bỏ tooltip; dòng đồng nghĩa/họ từ tô màu từ đã có; popup nhỏ đều 16px |
| FLASH-131 | `4d4acec` | ☰ List: hàng pill là nghĩa gốc của từ (nghĩa của bạn xanh lá, rồi máy dịch), NEW và ✕ cuối hàng; khối xanh chỉ còn câu, có câu mới hiện |
| FLASH-132 | `69df50f` | Từ không có nghĩa nào (sau khi tra) tự xóa, Undo được; hàng pill thẳng mép với từ và nút loa; không có nghĩa của bạn thì nghĩa đầu của máy dịch thành pill xanh |
| FLASH-133 | `2e82c3a` | ☰ List: từ chính lùi xuống 2px |
| FLASH-134 | `d2c6eae` | ☰ List: từ chính chỉ lùi 1px (máy tính và điện thoại) |
| FLASH-135 | `5c884ca` | ☰ List: pill nghĩa không trùng (gộp chữ hoa/mã dấu), ✕ góc phải trên khi rê/chạm để xóa nghĩa hoặc bỏ gợi ý; popup nhỏ lùi chữ chính 1px |
| FLASH-136 | `c8d3e3a` | Biển Definition bỏ chữ i (tooltip để lại); ✕ pill tròn xám 16px gọn; nghĩa trong mọi popup cùng 18px đậm vừa, gợi ý cũng vậy |
| FLASH-137 | `7e9edb7` | Biển báo căn giữa: chữ và ký hiệu (vẽ lại bằng SVG) đúng tâm, ba mặt biển cùng đường tâm, cùng cao, cột cùng chạm đất |
| FLASH-138 | `0d05a09` | ☰ List: hàng pill cách từ 17px (17/17) |
| FLASH-139 | `28f7c5e` | Mặt trước Podcast: nút âm thanh bấm khi đang phát thì tắt (trước đó phát lại từ đầu); chân biển báo cắm ngang thanh thời lượng |
| FLASH-140 | `955a6c1` | Gợi ý nghĩa trong chỗ trống cùng cỡ, cùng kiểu chữ với câu (chỉ khác màu); bỏ quy tắc cũ “mặt trước theo cỡ mặt sau” |
| FLASH-141 | `3e64ea2` | Từ không có câu riêng được đục lỗ trong câu ví dụ từ điển (không còn mặt trước chỉ có từ); từ tạo bằng cách bấm trên mặt sau thẻ giữ dòng nơi bấm làm câu của nó |
| FLASH-142 | `c0372de` | Từ có câu riêng ghi trong Notes (không phải câu của video) giờ được đọc đúng câu đó và có nút loa, không phát đoạn video của dòng khác nữa |
| FLASH-143 | `b734fcc` | ☰ List: số thứ tự nghĩa có dấu chấm (1. 2. 3.) |
| FLASH-144 | `adaec17` | ☰ List: nút 🌐 → Translate into meanings, ghi nghĩa máy dịch cho các từ chưa có nghĩa, pill Translating… khi đang dịch, Undo được |
| FLASH-145 | `cd78bd9` | Chỗ trống cloze rộng vừa nghĩa đang hiện (front), vừa từ khi lật (back), không giữ chỗ cho nhau |
| FLASH-146 | `f084d9d` | ☰ Full: bản dịch 🌐 nằm ở chỗ Answer (cùng cỡ, cùng vị trí, màu xanh) thay vì dòng đầu notes |
| FLASH-147 | `299ade6` | Khoảng cách đều 16px (đo theo chữ) giữa câu, Answer/bản dịch và notes, trong ☰ Full và card editor, máy tính và điện thoại |
| FLASH-148 | `c02cb23` | Vocabulary: thẻ câu đổi mặt trước thành cả câu dịch (Answer / notes / Tatoeba / máy dịch), nghĩa của từ tô vàng, nói lại cả câu; nút loa đọc bản dịch; không có bản dịch mới còn chỗ trống |
| FLASH-149 | `7ff70bb` | Từ của mình trong câu hỏi màu xanh đổi sang mực thường (editor, ☰ Full kẻ dòng, Speaking); card editor hiện placeholder Answer khi chưa có Answer |
| FLASH-150 | `d97a890` | Một rule khoảng cách chung cho mọi box (7.2): dòng chính 17 từ mép trên và 17 tới phần sau, còn lại 16; card editor (câu không Answer, Answer, bản dịch, placeholder, Save) và ☰ Full chỉnh theo |
| FLASH-151 | `7b9e308` | Mặt sau Vocabulary: mọi câu (của mình, ví dụ từ điển) có bản dịch ngay dưới, cách bằng giãn dòng thay vì khoảng giữa các phần |
| FLASH-152 | `aa8d2c0` | Popup sửa định nghĩa/ví dụ: nghĩa (và chữ mờ bản dịch) sát dưới dòng định nghĩa, cách bằng giãn dòng |
| FLASH-153 | `70713d8` | Mặt sau Vocabulary: giãn dòng của câu, khoảng câu → bản dịch và giãn dòng bản dịch bằng nhau (đo theo chữ, theo font của thẻ) |
| FLASH-154 | `cf1f6c3` | Sửa bug Vocabulary: câu ví dụ từ điển hiện bản dịch 2 lần; dấu câu (。 . ,) sau từ được tô rớt xuống dòng riêng; câu ví dụ được hỏi ở thẻ định nghĩa thiếu bản dịch mặt sau |
| FLASH-155 | `ebe98c3` | Thanh trên khi học (PC): cờ trái, New/Due/Done chính giữa, nút phải (Lessons + Vocabulary); thẻ câu hiện Translating… khi đang dịch thay vì đục lỗ, dịch trước cho thẻ kế, thử lại sau 1 phút nếu lỗi |
| FLASH-156 | `e6a561f` | Vocabulary E: editor hiện như thẻ — từ, nghĩa, câu/định nghĩa đang hỏi + bản dịch (sửa được), notes, họ từ; khoảng cách theo 7.2, từ cách mép trên 17 |
| FLASH-157 | `e7b3a20` | Thẻ khi học (Vocabulary, máy tính): không còn khung cuộn riêng, không giới hạn cao; thẻ trải từ thanh trên tới hàng nút, nội dung cân giữa; dài thì cả trang cuộn |
| FLASH-158 | `ec9b8a4` | Mặt sau thẻ: chỉ 3 cỡ (từ, nghĩa, còn lại), bản dịch cùng cỡ câu, nhãn Similar/Opposite thành pill; mỗi phần một màu riêng (câu thứ hai, notes, họ từ có màu mới) |
| FLASH-159 | `41b87ed` | Editor Vocabulary: con trỏ gõ chữ trong ô nghĩa còn trống (có chữ mờ) không còn dài và lệch, cao đúng một dòng như khi đã có chữ |
| FLASH-160 | `e8c38af` | Editor định nghĩa: thêm nghĩa của từ (sửa được), câu ví dụ thẻ đang hiện + bản dịch (sửa được), notes; khi học toàn màn hình thanh cuộn trong suốt, nền phủ cả dưới thanh cuộn |
| FLASH-161 | `149d94c` | Mặt sau thẻ: bấm vào chính từ của thẻ (từ chính hoặc từ tô trong câu) mở editor như E; bấm ra ngoài popup chỉ đóng popup, không lật/chấm/sang thẻ |
| FLASH-162 | `e77d668` | Mặt trước câu dịch: nghĩa không có trong câu dịch thì hiện thành dòng gợi ý tô vàng ngay trên câu; khớp nghĩa bỏ chữ đầu (bị chiếm đóng → chiếm đóng); các từ cùng câu không còn mặt trước giống nhau |
| FLASH-163 | `894209b` | Dọn dẹp: bỏ đồng hồ Speaking còn chạy ngầm mỗi giây (đã bỏ khỏi giao diện từ trước), bỏ lớp .tall không còn dùng; README bỏ mô tả đồng hồ/tiêu đề cũ |
| FLASH-164 | `8a33e18` | Dán nhập (Auto-detect, đoạn trộn): dòng `câu? : bản dịch` thành một thẻ có Answer, không còn bị tách đôi ở dấu ? thành hai thẻ sai |
| FLASH-165 | `7799201` | Bấm khoảng trống cạnh từ không còn mở editor (chỉ bấm đúng chữ); bấm ra ngoài editor lưu cả bản dịch và nghĩa của từ như Save; thông báo nghĩa tách bằng · |
| FLASH-166 | `1d5cf07` | Pill (noun/Opposite/▶/giờ) căn giữa theo chữ với mọi font; bản dịch mặt sau cùng font với câu (font câu luôn đủ dấu tiếng Việt); từ biến thể (adherents) nhận là từ đã có: popup hiện từ đó, trên thẻ mở editor |
| FLASH-167 | `13ff497` | Mặt trước câu dịch tự đọc tiếng Việt, 2 kiểu ngẫu nhiên (chữ + đọc, hoặc chỉ nghe trên cảnh Podcast kèm gợi ý nghĩa); thẻ cả câu cũng dùng mặt trước bản dịch; thẻ chưa dịch xong nhường cho thẻ đã sẵn sàng, dịch trước 5 thẻ kế |
| FLASH-168 | `ff0fe61` | Thẻ khi học: mặt trước không còn giữ chỗ ẩn cho phần mặt sau nên không bị đẩy dính lên trên; lật thẻ tính lại chiều cao, nội dung luôn cân giữa thanh trên và hàng nút |
| FLASH-169 | `bf95554` | Bỏ hẳn họ từ (related words) khỏi thẻ, editor, ☰ List và không thu thập nữa; tiêu đề định nghĩa (adherent to something) thành dòng thường phía trên; editor định nghĩa: bản dịch là chữ thật sửa được thay cho chữ mờ; font câu/định nghĩa và bản dịch luôn cùng một (đủ dấu Việt) |
| FLASH-170 | `3f67947` | Card editor: thanh notes chỉ dài đúng phần chữ, cách dòng trên 16px theo chữ (trước dính sát bản dịch); notes → Save 16px |
| FLASH-171 | `2f465d1` | Bỏ kiểu mặt trước 'chỉ nghe' (cảnh Podcast + gợi ý): mặt trước dịch luôn hiện đúng câu tiếng Việt đang đọc |
| FLASH-172 | `b9edc7b` | Editor E: câu trong editor giữ đều giãn dòng, không phần tử nào trong câu (đánh dấu, gạch chân khi chọn từ) làm giãn một dòng |
| FLASH-173 | `f10184e` | Editor E: sửa được câu/định nghĩa/ví dụ (cả của từ điển), ghi đúng nguồn; sửa câu thì bản dịch tự dịch lại, bản dịch tự gõ thì giữ nguyên không bị máy dịch đè |
| FLASH-174 | `1c3f1eb` | Mặt sau thẻ: bấm chữ của từ chính, nghĩa, bản dịch, tiêu đề định nghĩa, notes, hay từ tô trong câu đều mở editor như E; từ khác trong câu mở popup; khoảng trống không làm gì. Theater điện thoại: nối dòng ghi Easy/Med/Hard |
| FLASH-175 | `04a6d26` | Thẻ định nghĩa hỏi bằng ví dụ: mặt trước là bản dịch câu ví dụ, hết đục lỗ; pill căn theo giữa chữ thường (x-height), căn lại sau khi font tải; editor: pill noun cùng baseline với định nghĩa |
| FLASH-176 | `3e2fd1c` | Mặt sau thẻ: bấm bất kỳ chỗ nào không phải từ mở popup nhỏ (kể cả vùng trống) đều mở editor như E; nút ▶/giờ giữ việc riêng |
| FLASH-177 | `c3b27c4` | Từ tô vàng của thẻ mà cũng là từ riêng đã tạo (adherents): ô tô chia vàng + xanh (1 từ chia đôi, 2 từ chia ba), bấm phần xanh mở popup từ đó |
| FLASH-178 | `32bc1d0` | Mặt trước đọc bản dịch (tiếng Việt): lật thì dừng ngay, mặt sau đọc từ đầu; chỉ nối tiếp khi hai mặt đọc cùng một thứ |
| FLASH-179 | `6d129d3` | Định nghĩa không còn dịch (thẻ, danh sách, editor); chỉ câu ví dụ giữ bản dịch |
| FLASH-180 | `7339442` | Editor của thẻ từ hỏi bằng định nghĩa/Similar: hiện dòng đó (không dịch, không ô Translation) rồi câu của thẻ kèm bản dịch, như thẻ |
| FLASH-181 | `68530e5` | Thẻ chỉ hiện đúng cụm của nó (từ, nghĩa, định nghĩa, ví dụ); bỏ hỏi bằng câu bài khác, ví dụ từ điển, Similar/Opposite, câu Tatoeba (không tải nữa) |
| FLASH-182 | `79b45ff` | Swipe: thẻ đã lộ bên dưới luôn là thẻ hiện tiếp (không bị đổi sang thẻ đã dịch xong); editor: Return ở mọi ô (câu, ví dụ, bản dịch) là Save, ví dụ của định nghĩa lưu được, màu từ trong câu đúng như thẻ |
| FLASH-183 | `e9a9f01` | Tự tải trước bản dịch cho cả phiên (8 câu một lượt, cả ví dụ của thẻ định nghĩa), lưu offline; thẻ chưa dịch xong chờ, thẻ có trước học trước |
| FLASH-184 | `4ec4ad2` | Xoá bản dịch thì giữ trống (không tải lại, thẻ quay về câu đục lỗ); dòng note 📌 không còn bị coi là bản dịch; ô trống luôn hiện placeholder; ô dịch ghi Translation… |
| FLASH-185 | `4d7b8d3` | Bỏ hẳn mặt trước đục lỗ (câu, ví dụ, định nghĩa); thẻ chưa có bản dịch không bao giờ hiện, chờ thì chỉ hiện Translating… trên trang; bản dịch bị xoá thì hỏi bằng nghĩa |
| FLASH-186 | `88e0db7` | README: bỏ mọi mô tả thẻ đục lỗ của flashcard (còn lại chỉ Speaking bên Lessons) |
| FLASH-187 | `b331132` | Bản dịch câu trên thẻ (mặt trước và dưới câu ở mặt sau) cũng dùng VT323 như trong editor |
| FLASH-188 | `222890c` | Nghĩa của từ luôn màu cam đất ở mọi chỗ (thẻ, editor, popup, List), tách khỏi màu xanh của bản dịch |
| FLASH-189 | `d51fca1` | Bản dịch câu (thẻ và editor) đổi từ VT323 sang Handjet, pixel mảnh dễ đọc hơn |
| FLASH-190 | `f8c403b` | Bỏ font riêng: bản dịch câu (thẻ và editor) cùng kiểu chữ với câu ở trên |
| FLASH-191 | `4405368` | Thêm ~25 font lạ mà dễ đọc (đủ dấu tiếng Việt); mặt trước và mặt sau thẻ luôn khác font, thẻ dịch đổi font khi lật |
| FLASH-192 | `eb21b63` | Dọn 1 lần (tải backup trước): xoá dòng notes tự chép (câu, bản dịch, phiên âm IPA), giữ ghi chú tự viết |
| FLASH-193 | `b5e261c` | Editor: dòng câu hỏi màu chữ thường (không còn xanh trùng màu từ), trả lời xanh lá; gợi ý Answer → Translation…; câu + bản dịch trong editor từ nằm trong ô nền như ví dụ popup |
| FLASH-194 | `f52510c` | Ô câu trong editor từ: lề đều 12px quanh chữ, 16px giữa câu và bản dịch |
| FLASH-195 | `b12952b` | Tách thẻ: video = câu + bản dịch (có thì hiện, không thì thôi) + notes; Speaking = Q, A, notes, bỏ hết bản dịch; gợi ý Answer chỉ ở Speaking |
| FLASH-196 | `69b2a53` | Editor thẻ: tách Q/A (Shift+Enter 2 lần) hay gộp lại vẫn giữ màu và tra từ của các từ trong câu |
| FLASH-197 | `3733d9a` | Editor thẻ video: chỉ câu (không còn rule Enter 2 lần) + bản dịch chỉ đọc; Speaking bỏ chữ gợi ý Answer |
| FLASH-198 | `0e7de13` | Thanh Notes trong editor thẻ ôm trọn chữ (dấu trên, chữ thòng), khoảng cách vẫn đo trên chữ |
| FLASH-199 | `188afab` | Trả lại màu cũ khi Enter 2 lần: câu hỏi màu bài, trả lời màu chữ thường, từ của bạn trong câu hỏi màu chữ thường; vẫn giữ đánh dấu/tra từ |
| FLASH-200 | `f8676f7` | Dòng trả lời vừa hiện (Enter 2 lần) mà còn trống: gợi ý Type the answer (ô từ: Type the meaning) |
| FLASH-201 | `652c041` | Editor thẻ: thanh Notes cách chữ phía trên (câu hỏi, trả lời, bản dịch) và nút Save đúng 16px, không còn dính sát |
| FLASH-202 | `ec0cb10` | Trả lại màu FLASH-193 (câu hỏi chữ thường, trả lời xanh lá, từ giữ màu riêng); trả lời chỉ xuống dòng như thường, không cách thêm |
| FLASH-203 | `ff95d29` | Từ tra được trong câu đổi sang tím, không còn trùng xanh lá với câu trả lời/bản dịch |
| FLASH-204 | `2e86cbc` | Từ tra được trong câu: vàng mù tạt thay cho tím |
| FLASH-205 | `b1e003f` | Enter 2 lần: dòng trả lời nằm đúng chỗ dòng vừa xuống, chữ và Notes không còn nhảy |
| FLASH-206 | `b3d051f` | Ô thẻ dùng chung một cách căn trước và sau khi tách Q/A: không còn dịch lên dù font máy khác; mọi dòng cách nhau 28px |
| FLASH-207 | `4365087` | Màu editor thẻ về như cũ: tách Q/A thì câu hỏi chuyển xanh (biết đã sang Q/A), trả lời chữ thường; từ tra được về lại xanh lá |
| FLASH-208 | `2bbf1bf` | Trong câu hỏi đã đổi màu, mọi từ cùng màu câu hỏi (y như Vocabulary), vẫn bấm tra được |
| FLASH-209 | `d2863cb` | Trong câu hỏi xanh, mọi từ (của bạn và tra được) hiện xanh lá |
| FLASH-210 | `6d7c3df` | Sửa lỗi: chữ hiển thị trong ô ＋ và ô từ Vocabulary bị lệch lên so với con trỏ/bôi đen (cách căn của ô thẻ lan sang) |
| FLASH-211 | `587aa7c` | Bỏ 7 font thẻ quá nghiêng, khó đọc: Sriracha, Pacifico, Lobster, Dancing Script, Charm, Sedgwick Ave, Mynerve |
| FLASH-212 | `05350a9` | Settings: chọn font Trung/Hàn/Nhật thấy trước câu mẫu viết bằng từng font; nút công cụ gọn 1 dòng (🔁 Replace, 🧹 Clean up) |
| FLASH-213 | `69bc0bb` | Chọn font: mỗi font một ô vuông nhỏ một chữ, một hàng, trỏ vào hiện tên |
| FLASH-214 | `5ba9106` | Settings: bỏ dòng Chinese/Korean/Japanese, ba hàng ô một chữ hiện luôn, bấm là chọn |
| FLASH-215 | `d63db9b` | Nghĩa chính dưới chữ to (editor từ, popup từ) theo màu chủ đề: xanh dương ở Lessons, xanh lá ở Vocabulary |
| FLASH-216 | `491822d` | Ô trống có gợi ý: con trỏ cao đúng bằng chữ gợi ý (không còn dài ngoằng), mọi ô; thanh Notes chuyển ra khung ngoài |
| FLASH-217 | `a993e55` | Flashcard: nội dung luôn căn giữa theo chiều dọc, kể cả khi có phần tử khác chen vào mặt thẻ |
| FLASH-218 | `e2b9eaf` | Bỏ các font bo tròn mềm quá và font khó đọc (15 font); pill nghĩa: bấm lần nữa để sửa, con trỏ đặt đúng chỗ bấm (bỏ nhấn đúp) |
| FLASH-219 | `5d749f1` | Toàn màn hình: mọi loại flashcard (cả thẻ chỉ có từ) đều cao bằng khoảng trống, nội dung nằm giữa thay vì dính lên trên |
| FLASH-220 | `6cb408d` | Câu có từ ở dạng khác (came across / come across) vẫn hỏi bằng bản dịch câu, không còn hiện mỗi từ |
| FLASH-221 | `01e3d72` | Mặt trước chờ bản dịch: ba vạch mờ có ánh sáng quét qua và kính lúp đi tìm, thay chữ Translating… |
| FLASH-222 | `c376b2b` | Hiệu ứng chờ cân đối: ba vạch bằng nhau căn giữa, sáng quét cùng lúc, kính lúp đi qua lại trên vạch giữa |
| FLASH-223 | `684a2b5` | Hiệu ứng chờ dịch: khối chữ cùng hệ chữ của thẻ (Hán, kana, Hangul, Latin) đổi liên tục như đang giải mã, sóng sáng hình thoi lan từ giữa ra, cân đối |
| FLASH-224 | `aa1388f` | Bỏ các font bo tròn / viết tay: Patrick Hand, Nunito, Shantell Sans, Andika, M PLUS Rounded, Zen Maru Gothic, Gowun Dodum |
| FLASH-225 | `a5b82eb` | Từ không có câu nào: mặt trước là Podcast (đọc to), không bao giờ hiện chữ gốc; mặt trước chỉ có chữ khi là bản dịch |
| FLASH-226 | `536fa1c` | Không tải được bản dịch câu (máy dịch lỗi/chặn): thẻ không chờ mãi, chuyển sang mặt Podcast đọc to |
| FLASH-227 | `73d4c86` | Thứ tự học: mọi thẻ ôn (đến hạn, Done, vừa Again) xáo ngẫu nhiên tuyệt đối, cả phiên học theo ngôn ngữ; chỉ thẻ mới theo thứ tự (Lessons cũng vậy) |
| FLASH-228 | `f82ce36` | Đổi ngôn ngữ khi học: lá cờ có cán hé vào từ mép trái, nghiêng xuống, vẫy rồi rút về |
| FLASH-229 | `b01bffa` | Chỉ giữ font dễ đọc: 12 font web (Inter, Be Vietnam Pro, Manrope, Lexend, Work Sans, Montserrat, Source Serif 4, Literata, Lora, Merriweather, Bitter, Roboto Slab), 4 font máy, Noto cho Trung/Hàn/Nhật |
| FLASH-230 | `fc268fb` | Mỗi lần đọc/phát trọn từ (mặt trước, mỗi vòng mặt sau, clip) +1 lần nghe; thanh 🎧 |
| FLASH-231 | `60dd15a` | Chỉ đếm lần nghe ở mặt sau; mặt trước không tính |
| FLASH-232 | `ad9a0ae` | Mặt trước: nghĩa không có trong bản dịch thì chỉ hiện (và đọc) nghĩa, không kèm bản dịch câu |
| FLASH-233 | `be88e5d` | Bấm vào thẻ từ (mặt sau, chỗ trống, bản dịch, notes, chữ chính ở mặt trước) mở popup từ thường thay cho trình sửa nặng; E vẫn mở trình sửa |
| FLASH-234 | `26a93d8` | Một popup từ duy nhất: bấm thẻ, E, ☰ List, tìm kiếm đều mở popup từ; sửa được câu và bản dịch ngay trong popup (Return/bấm ra ngoài lưu, Undo được); bỏ trình sửa từ cũ (chỉ thẻ định nghĩa/ví dụ giữ ô sửa nhỏ) |
| FLASH-235 | `26a93d8` | Mặt sau flashcard: chữ chính, nghĩa và câu cách đều nhau (nghĩa không còn dính chữ chính); dòng pinyin không còn tách chữ Latin thành từng chữ cái |
| FLASH-236 | `26a93d8` | Undo/Redo dừng âm thanh đang phát và không tự phát thẻ được đưa về (cả theater) |
| FLASH-237 | `45191d7` | Flashcard/Podcast: âm thanh mặt trước, mặt sau và clip chỉ phát một lượt khi 🔁 Loop tắt |
| FLASH-238 | `24e114f` | Vocabulary: tắt 🔁 Loop khi đang đọc thì dừng ngay sau lượt đó, không lặp tiếp |
| FLASH-239 | `f152e44` | Mặt trước thẻ ví dụ/định nghĩa từ điển luôn là bản dịch của chính câu đó, không còn lặp nghĩa từ; nghĩa có dấu chấm cuối vẫn tìm thấy trong bản dịch |
| FLASH-240 | `33a9dff` | Thẻ cùng một từ (từ, định nghĩa, ví dụ) luôn cách nhau ≥10 thẻ, không đủ thì rải đều cả lượt, không dồn cuối (Vocabulary và task) |
| FLASH-241 | `3067ff3` | Nghĩa từ tiếng Trung không lặp pinyin: “bǐ – so với” hiện “so với” trên thẻ |
| FLASH-242 | `774235e` | Từ mới của Vocabulary cũng xáo ngẫu nhiên (trong Vocabulary và task), vẫn lấy từ đầu danh sách cho số từ mới mỗi ngày; từ ôn vẫn tự xáo riêng, thứ tự mới/ôn theo ⚙️ |
| FLASH-243 | `02169f9` | Xáo lại sau mỗi lần chấm nhớ 10 thẻ vừa học: một từ có nhiều thẻ con (như dictate) không còn hiện cách một thẻ một lần mà luôn cách xa các thẻ khác |
| FLASH-244 | `b68be8c` | Một từ chỉ hiện tối đa 3 thẻ một ngày (từ và các thẻ định nghĩa/ví dụ của nó gộp lại), các thẻ còn lại để ngày sau; 3 thẻ đó cách nhau xa nhất có thể, ở chỗ ngẫu nhiên |
| FLASH-245 | `3003634` | Mỗi từ ưu tiên 1 thẻ/ngày: chỗ trong ngày chia cho thẻ đầu của mọi từ trước, thẻ thứ 2 rồi thứ 3 chỉ khi còn chỗ (tối đa 3), cả Vocabulary lẫn task |
| FLASH-246 | `a5ca43f` | Luật học mới (Lessons và Vocabulary): New đến khi nghe đủ 20 lần (Good/Again không đổi gì); Due cần Good 3 lần liền để sang Done; Done về ôn chỉ 1 lần: Good thì tự xoá, Again thì về New nghe lại từ 0/20; bỏ ±10 trên 50 và 30 lần nghe khi ôn |
| FLASH-247 | `45b41f7` | Bể nước cờ: nghe đủ thì thay số 20/20 bằng 3 chấm tròn trắng (mỗi Good liền tô một chấm, Done tô cả ba); theater YouTube không đếm lượt nghe |
| FLASH-248 | `abb8dc1` | Thẻ New: Again +10 lần nghe cần, Good −10, tối thiểu 20 (mức Listening), không giới hạn trên; phải nghe đủ số cần mới sang Due; Again ở Done đưa về 20; Lessons, Vocabulary, theater |
| FLASH-249 | `aa7b7e2` | Bể nước cờ: bỏ vạch dọc sáng trên thành bể, phao đổi từ cam sang trắng |
| FLASH-250 | `d223518` | Bể nước cờ: phao xanh lá khi nước xanh dương, xanh dương khi nước xanh lá; hiệu ứng +1 (nước bắn, giọt, +1) chỉ khi còn đếm lượt nghe (n/20), nghe đủ (3 vòng) thì không |
| FLASH-251 | `14287b6` | Sidebar Vocabulary có lại thư mục bài: dưới thẻ Vocabulary (các ngôn ngữ English, 한국어…) là lưới thư mục các bài có từ, đếm và nước theo từ; bấm vào học riêng từ của bài đó, còn bấm ngôn ngữ thì học chung; khoảng cách sidebar đều 12px (Today → thẻ Vocabulary → thư mục, cả bên Lessons Today → thư mục, trước 18px) |
| FLASH-252 | `02847a1` | Sidebar: lưới thư mục bài thẳng mép trái/phải với Today và thẻ Vocabulary (bỏ 6px thụt mỗi bên), Lessons và Vocabulary, máy tính và phone |
| FLASH-253 | `eaec584` | Vocabulary học xong: Daily limit chỉ đếm thẻ bị giới hạn ngày giữ lại (không đếm trứng 🥚, không đếm thẻ quá 3 lần/từ), Study N more luôn học được; ẩn lá cờ thừa |
| FLASH-254 | `80cf640` | Bỏ luật trứng 20 câu: từ mới học được ngay, trứng 🥚 vẫn thu thập câu như cũ |
| FLASH-255 | `417eb4d` | Bỏ thẻ học định nghĩa: định nghĩa từ điển chỉ còn để xem (popup, ô sửa, ☰ List), không bao giờ thành thẻ; thẻ ví dụ và Synonym/Antonym/Phrases giữ nguyên |
| FLASH-256 | `ffb030e` | ☰ List: số 1. 2. của nghĩa đổi sang màu chữ (bỏ xám); dấu chấm ở Examples nằm giữa dòng chữ, cả câu tiếng Trung |
| FLASH-257 | `de102ab` | ☰ List: số canh phải, cột rộng theo số dài nhất (10. 11. 12.), chữ mọi dòng bắt đầu thẳng hàng |
| FLASH-258 | `b891596` | ☰ List: số nghĩa cùng độ đậm với chữ, dấu chấm Examples và notes đổi sang màu chữ (bỏ xám), giống Lessons |
| FLASH-259 | `39e2f37` | Mọi danh sách đánh số (☰ List, popup, notes mọi nơi, ô soạn notes): số canh trái, 9. và 10. bắt đầu cùng chỗ, chữ thẳng hàng |
| FLASH-260 | `d87b2d8` | Mặt sau thẻ: nhãn từ loại của định nghĩa rút gọn như popup |
| FLASH-261 | `20ab6fe` | Mặt sau thẻ Vocabulary: Notes chỉ để xem, không sửa ngay trên thẻ (sửa trong popup/editor) |
| FLASH-262 | `2541946` | Mặt sau thẻ: Notes không in pinyin nữa (như tiếng Nhật), bullet nằm đúng dòng chữ |
| FLASH-263 | `bef3d73` | Vocabulary: còn /10 thì mặt trước là Podcast (nghe), đủ nghe mới sang 3 chấm với mặt trước là bản dịch, như theater |
| FLASH-264 | `b1800ce` | Thẻ Vocabulary: Notes kéo lên 0.1em, câu → Notes bằng chữ → nghĩa |
| FLASH-265 | `62d6323` | Dọn code: `wordSpans`, `streamExtParse` bỏ giá trị đầu không dùng; không đổi gì khi dùng |
| FLASH-266 | `9023ca2` | Dọn code: bỏ biến vocabVideoId chỉ ghi mà không đọc; không đổi gì khi dùng |
| FLASH-267 | `6e37743` | Chấm thẻ nhanh gấp ~2,5 lần (điện thoại giả lập: ~380 ms → ~150 ms): bỏ các luật CSS `:has()` khiến mỗi lần chấm phải tính lại style cả trang; không đổi gì khi nhìn |
| FLASH-268 | `9a9a663` | Tính style mỗi lần chấm ~115 → ~65 ms (điện thoại giả lập); Vocab giữ class focus khi vẽ lại; Lessons cũng bớt một lần tính cả trang mỗi lần chấm |
| FLASH-269 | `8ec0afc` | Đếm nghe: lần phát nghe được ít nhất nửa khi thẻ đã lật vẫn được tính (chấm/sang thẻ giữa chừng, hoặc bắt đầu từ mặt trước) |
| FLASH-270 | `a15f083` | Quick: undo sang phải shuffle, bỏ thẻ lót dưới, kéo/chấm thì viền xanh/đỏ thay dấu ✓ ✗ |
| FLASH-271 | `044bb43` | Quick: chấm ngay, âm thanh lặp, chữ màu, sửa qua popup chung, thẻ sau nằm dưới, khoảng đều, mặt sau xanh, câu to, bỏ xám |
| FLASH-272 | `d7d1521` | Quick: chấm bay ngay không rung, xóa dùng hiệu ứng cắt của Focus, lặp âm dùng cài đặt Loop chung |
| FLASH-273 | `8e909f9` | Quick: listen-loop or off, full headphones icon, no Aa (focus random look fixed per card), smoother flip/swipe, sound stops on every step |
| FLASH-274 | `6d5fcf0` | Quick end screen: score ring, chips, one solid next step, trimmed top bar, Enter/R keys |
| FLASH-275 | `3149155` | Quick: collected sentences/definitions show as their own cards |
| FLASH-276 | `080c754` | Vocabulary focus flashcards removed, all word study opens Quick (M too); headphones right of shuffle, centred slash |
| FLASH-277 | `2c02905` | Quick: no title, 8:5 card, equal gaps, whole-card delete cut, meaning sized apart, YouTube clips; word-only lessons off the Lessons sidebar |
| FLASH-278 | `3087fb4` | Quick: language flag on the top bar (big left on a computer, ✕ right; small on a phone, tap to leave) |
| FLASH-279 | `8ca15e7` | Quick: no card behind at rest or while flipping; next card shows only on swipe, grade or delete |
| FLASH-280 | `34bfe2f` | Quick words only (none in Lessons); flag runs in from the left on a computer, small in place of ✕ on a phone; YouTube clips from any lesson |
| FLASH-281 | `3ae72e9` | Quick: ✕ back at the left of the top bar on a computer |
| FLASH-282 | `34e756f` | Quick: sound off is the headphones faded, no slash |
| FLASH-283 | `bd0ae4f` | Quick: Good/Again fly-off slowed to half a second, easing in |
| FLASH-284 | `93e0001` | Quick: back sizes in order — word/sentence biggest, meaning smaller, example no bigger than meaning |
| FLASH-285 | `0c54189` | Quick: fly-off 0.4 s |
| FLASH-286 | `035e7f9` | Quick: fly-off 0.3 s |
| FLASH-287 | `dfec204` | Quick: fly-off 0.35 s |
| FLASH-288 | `ac62792` | Quick: bigger card (up to 880×550, keeps 8:5), round sound button lit while playing, reads word + sentence, no grey ink |
| FLASH-289 | `d35889d` | Quick: Enter flips then grades; no combo; definition cards show the word on the back; long fronts fit; running ring on 🔊 |
| FLASH-290 | `74376f3` | Quick: sentence and definition cards hide the word on the front; ✏️ edits that card itself |
| FLASH-291 | `38e3c15` | Quick: only the word and its sentences, A/B only, translating letters; clean torn strip on delete |
| FLASH-292 | `2fdcc25` | Torn strip of a deleted line: one flat colour |
| FLASH-293 | `f600025` | Quick end screen: one ring of the whole run, one button |
| FLASH-294 | `fe9418a` | Only example sentences are cards (definition examples too); no definitions, synonyms or phrases; end button Again |
| FLASH-295 | `dd35ff7` | Quick: small tools, close ring, copy the card itself; Words first lock in the sidebar; eggs stay while studied; caret in an emptied pill; name not a button |
| FLASH-296 | `10e0a28` | The word and its own sentence are one card; no example card repeats it |
| FLASH-297 | `ddedb90` | Quick: icons, card and ✗/✓ evenly spaced as seen, computer and phone |
| FLASH-298 | `a70eb1f` | Quick ⌘C copies only the sentence, no meaning |
| FLASH-299 | `4611618` | Quick: words on the back look up and make cards as in Focus; Esc closes only the popup |
| FLASH-300 | `358a290` | Quick flag from the word's own language |
| FLASH-301 | `df1a974` | Round Quick button in a lesson shows ⚡ |
| FLASH-302 | `78c60a0` | Quick ✓ makes a word Done; all Done → finished flag, no more lock |
| FLASH-303 | `d7e2063` | Quick fully random by default, mixed across lessons; 🔀 reshuffles |
| FLASH-304 | `9265dc7` | Lesson unlocks only when every word has its ✓; ✗ keeps it locked |
| FLASH-305 | `01c2998` | Words TTS only, word then sentence; Quick recolours after add; flag pulls back on exit |
| FLASH-306 | `8609c09` | Quick 🔀: two plain cards fan out and drop back in 0.36 s; no Shuffled toast |
| FLASH-307 | `f126485` | A word keeps at most 5 collected sentences (first five, deleted ones still counting) |
| FLASH-308 | `608c003` | Quick 🔀: a big hand with a cloth wipes the old card away left to right, uncovering the new one (0.56 s) |
| FLASH-309 | `ca137e2` | Vocabulary's old flashcard engine removed (session, faces, front sounds, scenes, hidden 🔊/speed/loop), about 1,200 lines |
| FLASH-310 | `374da2b` | Quick: text fitted to the card, board-eraser wipe, no button backgrounds but 🗑, end ring type fits long counts |
| FLASH-311 | `800cd8b` | Quick wipe clears the whole card, edges and top buttons included |
| FLASH-312 | `4e1138a` | Quick: smaller text caps, wipe reveals as it goes and spares ✏️ 🔊, centred shuffle icon |
| FLASH-313 | `d3a1de2` | Quick end screen without the top bar; ✕ and Again side by side, same size |
| FLASH-314 | `866808b` | Quick end screen: ✕ solid red |
| FLASH-315 | `9d7a605` | Quick: 🔀 hidden with one card left |
| FLASH-316 | `10b83fb` | Quick: Shift makes a word from a selection on the back |
| FLASH-317 | `42d36a4` | Quick: S/🔊 stop, shuffle changes the top word, back in 3 sizes |
| FLASH-318 | `766f87d` | Quick keeps a run left part way; only the studied word yellow |
| FLASH-319 | `0779d75` | Quick end screen animation, bold ✕, keys go to windows over Quick |
| FLASH-320 | `fedcf8b` | End screen ✕ bigger and bolder |
| FLASH-321 | `c7b6a34` | End screen icons only: ✕ and ↻ Again |
| FLASH-322 | `103bba1` | ↻ opened up, ✕ and ↻ lines 4 px |
| FLASH-323 | `dd8642f` | Quick end: bars leave with the last card in one timing; ring and buttons rise together |
| FLASH-324 | `033225f` | Quick end keys work while the last card is still leaving |
| FLASH-325 | `fd0ad92` | Again on a new card adds 5 listens, not 10 |
| FLASH-326 | `30919dd` | New, Due and Done each shuffled at random (all modes but YouTube) |
| FLASH-327 | `9dd9736` | Shorter New/Due/Done hover lines from the settings |
| FLASH-328 | `c63caeb` | Quick sentence front without pinyin; 得 read as de after verbs |
| FLASH-329 | `2ca099e` | Study shortcuts work at once after a click |

Hàm chính: `buildVocabCard`, `fillVocabCard`, `otherLessonSentence`, `fetchWorld`, `worldSentences`, `worldFits`, `vocabBackInner`, `flipVocab`, `flyVocab`, `gradeVocab`, `settleVocabCard`, `showVocabDeck`, `fitVocabCards`, `CARD_LOOKS`, `cardType`, `TYPE_LATIN`, `TYPE_CJK`.

### POD: Podcast (nghe từ)
| Mã | Commit | Là gì |
|---|---|---|
| POD-1 | `bb624f3` | "Listen blind": nghe mù các câu của từ, mỗi lần một cảnh |
| POD-2 | `226deff` | Tên Podcast, 16 cảnh |
| POD-3 | `c4a564e` | Vuốt và phím mũi tên để chấm, undo/redo, E sửa, thanh thời gian |
| POD-4 | `2d9fe9f` | Dùng nút học chung: undo, redo, ▶/■, Show, Again/Good |
| POD-5 | `7b9b5c1` | Trang 3 phần: ✕ trên, nút cố định dưới, cảnh và đáp án ở giữa |
| POD-6 | `5960a85` | Mặt trước và mặt sau như nhau (chỗ đáp án giữ sẵn), không chuyển động khi Show |
| POD-7 | `ec87315` | Đủ rule: lookup, Delete/W/⌘C, Shift thêm từ, thanh chọn trên điện thoại |
| POD-8 | `21fa119` | Mặt trước chỉ có cảnh (to); mặt sau chỉ có chữ (to); tiến độ thành vòng trên nút âm thanh |
| POD-9 | `ea6c79f` | New/Due/Done trên đỉnh; nguyên câu YouTube; giãn khoảng cách |
| POD-10 | `d9ce2a9` | Mặt sau giống flashcard: 28px, highlight vàng, mốc thời gian mỗi câu |
| POD-11 | `0cb743b` | Từ và nghĩa cùng một dòng; mỗi câu một khối có nền |
| POD-12 | `b59ff4f` | Từ to và nghĩa to; câu không nền; highlight màu cảnh, căn khít chữ |
| POD-13 | `ef5c3e9` | Chọn trước, học sau: từ tự tìm chưa chọn hiện ngay, ✕ xoá / ✓ học, 🧺 đếm; 字 mở Podcast ở mọi bài; pinyin một dòng riêng |
| POD-14 | `af6d193` | Bỏ bước chọn: một cách học cho mọi từ (Show, Good/Again, 🗑 xoá); hình động lại, chấm tròn và thanh thời lượng; task học mọi từ bằng Podcast |
| POD-15 | `bb0fca5` | Thanh trên như mọi mode (cờ, New/Due/Done, ✕ chung) |
| POD-16 | `d0a1d9b` | Podcast có cả bên Lessons; bỏ nút 🗑 (Delete và ✕ của thanh chọn vẫn xoá) |
| POD-17 | `2334974` | Hình động nhẹ, chậm, không nháy (bỏ nháy sao, đèn, TV nhiễu, ▶) |
| POD-18 | `298b2dd` | Thêm một câu từ thế giới vào các câu được đọc |
| POD-19 | `128c757` | Mốc thời gian nằm đầu dòng chữ ở mặt sau |
| POD-20 | `682fb3a` | Hai câu thế giới khác nhau mỗi lần |
| POD-21 | `6521eb2` | Chỉ còn ở Vocabulary; mặt trước đọc từ (giọng tự nhiên nhất có), Show mới phát các câu; bỏ chấm tròn |
| POD-22 | `98ac5ec` | Luân phiên các giọng tốt (Natural của Edge…) cho mỗi từ, mỗi câu |
| POD-23 | `7a65374` | Bỏ chế độ Podcast (nút 🎧, trong task); mặt trước của nó thành một kiểu flashcard |
| POD-24 | `a171f78` | Dọn hết code chế độ Podcast cũ; chỉ giữ các cảnh động cho mặt trước nghe của flashcard |
| POD-25 | `16e64b0` | Mọi vật trong cảnh Podcast đều chuyển động nhẹ, chậm (dù+cột, cây+thân, mây, chim, TV, đèn, sao, sóng âm, cốc) |
| POD-26 | `2161393` | Cảnh cuộc gọi cân đối: hai nút đỏ/xanh tỏa vòng thay phiên, cùng cỡ; avatar vòng nhẹ ở giữa |
| POD-27 | `36a5da7` | Cảnh tàu điện: chấm tàu chạy theo đúng tiếng đọc như thanh thời gian, không tự chạy vòng 10 giây |
| POD-28 | `f447d89` | Cảnh tàu điện: tàu đứng tại chỗ, các toa nhún nhẹ, vệt gió phía sau; đường đỏ có ga thành đường ray đứng yên |
| POD-29 | `59c10dc` | Cảnh tàu: bỏ thanh thời gian chạy bên dưới, đường ray thay chỗ nó, không còn gì chuyển động dọc theo |
| POD-30 | `955a6c1` | Điện thoại: biển báo nhỏ lại (70%) cắm ở đầu trái thanh thời lượng ngắn hơn, không đè cảnh, không lòi ra khỏi thẻ; tàu thu toa cho vừa |
| POD-31 | `d155043` | Subway: tàu chạy trái → phải, đầu tàu bên phải có kính lái, gió thổi phía sau (bên trái); điện thoại: tàu dạt phải để gió không đè biển báo |
| POD-32 | `5aad7d0` | Điện thoại: biển báo không còn đè lên cảnh — biển đứng riêng bên trái, cảnh thu 72% bên cạnh, cách 12px |
| POD-33 | `f50790c` | Vocabulary/Podcast và giọng đọc Lessons: mở ô sửa từ/popup chỉ tạm dừng, đóng hết thì tự phát tiếp (luật của theater) |
| POD-34 | `5e7a197` | Giọng đọc tiếng Trung luôn là phổ thông: bỏ hẳn giọng Quảng Đông (Hồng Kông, Macau) ở mọi chế độ |
| POD-35 | `a5c0364` | Thẻ từ: câu lấy từ phần trả lời/notes không còn phát nhầm clip của dòng video, mà đọc bằng giọng máy |

Hàm chính: `openBlind`, `closeBlind`, `blindItems`, `blindAutoItems`, `blindLines`, `blindNext`, `paintBlind`, `paintBlindLive`, `blindPlay`, `blindPlayOne`, `blindPlayLine`, `blindPlayer`, `blindSpeak`, `blindGrade`, `blindUndo`, `blindEdit`, `blindAct`, `blindFly`, `blindArt`, `blindSceneFor`, `blindCountsHtml`, `withLeadTime`, `blindTime`, `BLIND_SCENES`.

### WORDS: Words list (từ theo tần suất)
| Mã | Commit | Là gì |
|---|---|---|
| WORDS-1 | `961cf80` | Cửa sổ Words: dải tần suất, câu của từ, xoá/ẩn từ, bóng thiên thần |
| WORDS-2 | `21c73f3` | Trang ngôn ngữ: mọi khối cách nhau 32px; From the web bỏ khung, tiêu đề như Waiting for you |
| WORDS-3 | `68530e5` | List: dòng Similar/Opposite/Phrases có ✕ xoá; bóng xoá bọc đúng hàng và mang nội dung hàng bay đi |
| WORDS-4 | `fb7f3ee` | Similar/Opposite đổi thành Synonym/Antonym |
| WORDS-5 | `a0dc845` | Seen once bên Vocabulary: từ đã chấm (cả chấm từ trước) cũng tính là đã xem, giống Lessons |
| WORDS-6 | `14bef6c` | Pinyin/furigana cách chữ chính 8–9 px ở mọi nơi: furigana trên từ tiếng Nhật ở thẻ Vocabulary nâng lên, dòng pinyin trên câu hạ xuống |
| WORDS-7 | `43c41e5` | Thẻ Vocabulary: bỏ dòng pinyin trên câu tiếng Trung, giống câu tiếng Nhật không có furigana |
| WORDS-8 | `a137924` | Thẻ từ: furigana/pinyin trên thẻ mà cả dòng là chính từ đó; cách đọc tải muộn vẫn hiện lên thẻ đang mở |
| WORDS-9 | `5795c4a` | Từ có gạch nối, dấu nháy, dấu chấm (non-aggressive, don't know) được tô màu trong câu như các từ khác |
| WORDS-10 | `a7784a8` | Karaoke khớp tiếng: câu là một phần của dòng thì chỉ sáng khi tới đoạn đó; giọng online theo đúng thời gian phát; không chớp giữa các từ (popup, Speaking, Lives) |
| WORDS-11 | `c222a55` | Notes: bấm chấm đầu dòng hoặc trỏ chuột vào dòng rồi bấm ⌘⌫ là xoá cả dòng; ⌘Z lấy lại |
| WORDS-12 | `01874ed` | Notes: trỏ vào chấm đầu dòng thì con trỏ thành bàn tay |
| WORDS-13 | `4e6dfe4` | Notes: xóa dòng xong con trỏ ở ngay chỗ dòng đó, không nhảy lên đầu |
| WORDS-14 | `a2895c0` | Notes: list dán vào thành mục cùng cấp (hết lồng list, hết bullet lệch mép), Shift+Return hai lần lại ra chữ thường; vùng bấm xóa bullet rộng ra cả dải trống bên trái dòng đầu |
| WORDS-15 | `1999b26` | Đoạn video của từ kiểm tra video player đang thực sự phát (không chỉ video vừa yêu cầu), hết cảnh từ tiếng Anh phát tiếng video Trung |
| WORDS-16 | `56b5725` | Popup từ: chữ Latin (rhythmic) sát nghĩa hơn, khoảng cách bằng chữ Trung/Nhật/Hàn |
| WORDS-17 | `aea85fb` | Nghĩa tiếng Trung bỏ pinyin ở đầu ở mọi chỗ: tooltip hover, list, Nest, Search, extension |
| WORDS-18 | `446b407` | Sửa thật nghĩa kèm pinyin trong dữ liệu; popup mở thì Space/phím học không lọt ra ngoài; bể đầy chạm mép; bỏ CSS thừa |
| WORDS-19 | `4deb125` | Word list: no 🆕 ⏳ ✅ mark on its cards; README describes Vocabulary as ⚡ Quick only |
| WORDS-20 | `d36f159` | Exit-arrow badge on the word book cover that leads back to Vocab |
| WORDS-21 | `89ceb1f` | Exit arrow centred on the word book cover, pointing back, large and yellow |
| WORDS-22 | `7371c1f` | Word book cover exit icon: a plain ← arrow |
| WORDS-23 | `ed4c25f` | Rings show only the numbers, no Words label |
| WORDS-24 | `3066165` | Word book cover tilts on hover; white ← arrow |
| WORDS-25 | `198a4c7` | Words first counts every word made so far; new words lock again |
| WORDS-26 | `1def5a7` | ⚡ colour follows the Words first lock |
| WORDS-27 | `5da696a` | Words first removed; ⚡ always yellow |
| WORDS-28 | `c5b0325` | Full ⚡ glows and jolts gently |
| WORDS-29 | `cc41010` | Full ⚡ crackles with small sparks |
| WORDS-30 | `2ca099e` | Lock back: words before the lesson; ⚡ only on locked lessons |

Hàm chính: `openWords`, `closeWords`, `wordPopHtml`, `wordAct`, `hideWord`, `wordFly`.

---

## Chung


### DICT: Từ điển riêng trong ô sửa thẻ
| Mã | Commit | Là gì |
|---|---|---|
| DICT-1 | `961cf80` | Trang từ điển ngoài nhúng vào (chinesedictionary.mobi, Bing) |
| DICT-2 | `b554aef` | Từ điển riêng: từ của câu, pinyin, nghĩa Google, bỏ từ thông dụng và sọt rác, ＋ thêm vào notes |
| DICT-3 | `7ead1be` | Thiết kế lại: câu ở đầu (gạch chân từ mới, bấm nhảy tới), thẻ từ: pinyin màu thanh điệu, 🔊, nghĩa theo loại từ, nút Add, khung chờ nhấp nháy |
| DICT-4 | `682fb3a` | Hai câu ví dụ “In the world” dưới mỗi từ mới |
| DICT-5 | `31c7331` | Lọc mảnh chỉ gồm từ thường (你有), Delete xoá từ gợi ý, Shift lưu từ đang trỏ |
| DICT-6 | `be77efc` | Từ đã có ở bất kỳ bài nào không đề xuất lại; trong câu tô xanh lá (đã có), thẻ nền xanh nhạt |
| DICT-7 | `3d5d9b9` | Xoá một lần là mất hẳn ở mọi bài, không đề xuất lại (bỏ luật 3 lần); không ô nào tự đặt con trỏ khi mở |
| DICT-8 | `b9932c5` | Delete/Shift liên tục không cần nhúc nhích chuột (mọi list); từ vừa Add chuyển xuống Already yours |
| DICT-9 | `f9e5447` | Khung sửa từ bỏ câu phía trên, dùng câu thế giới khi đang hiện; Save bên phải ở mọi khung sửa |
| DICT-10 | `d7cebf9` | Bỏ mục gập Already in your words: hiện đủ mọi từ (trừ từ đã xoá), chưa tạo trước rồi đã tạo, theo thứ tự câu |
| DICT-11 | `6dd45a6` | Từ đã có gọn một dòng; bỏ In the world; từ đã xoá nền đỏ trong câu, bôi đen + Shift để học lại (tạo tay luôn bỏ ẩn) |
| DICT-12 | `a717735` | Bỏ dòng đếm từ; giữ câu ví dụ thế giới dưới mỗi từ, chỉ bỏ nhãn In the world |
| DICT-13 | `e63c4d7` | Từ đã có hai dòng: từ + pinyin, rồi nghĩa |
| DICT-14 | `31984d2` | Thẻ từ mới cũng hai dòng: từ + pinyin + 🔊, rồi nghĩa |
| DICT-15 | `c7d0edf` | Bấm từ đỏ (đã xoá) là mở ô học lại; bỏ con trỏ dấu ? ở mọi chỗ |
| DICT-16 | `6fe4717` | Lại ba dòng cân đối: từ + 🔊, pinyin, nghĩa (từ dài không đẩy 🔊 xuống) |
| DICT-17 | `032d080` | Delete/Shift tức thì: lấy thẻ dưới chuột lúc bấm (cả sau khi cuộn), thẻ đi ngay |
| DICT-18 | `eec36a0` | Ô sửa thẻ: từ điển đọc mọi câu đang hiện; câu đầu từ điển không còn lặp chữ |
| DICT-19 | `a3e9ca1` | Từ tiếng Anh khác đuôi (passports/passport) chỉ hiện một lần |
| DICT-20 | `5111240` | Câu đầu từ điển bỏ gạch chân; tạo từ xong: từ nảy xanh, dòng notes sáng lên, báo đã thêm |
| DICT-21 | `197a1c6` | Bỏ đường kẻ dưới câu đầu từ điển; click ra ngoài khung sửa từ đóng được cả sau khi Add |
| DICT-22 | `321567a` | Khoảng cách câu–thẻ cân đối (16 px); tạo từ xong hiện dòng xanh “✓ … added” ngay dưới câu |
| DICT-23 | `8064cf8` | Bỏ dòng “added”; tạo hết từ của câu: khung xanh “Sentence complete” có dấu ✓ nảy, số từ |
| DICT-24 | `07954ab` | “Sentence complete” không nền, đầu từ điển không đổi màu nền |
| DICT-25 | `817a1f6` | Không có từ nào để thêm: hiện ghi chú nhỏ giữa khung (Nothing to add here, bấm từ đỏ để học lại) |
| DICT-26 | `b921742` | Từ đã có/vừa Add rời danh sách như Delete; bấm từ xanh ở câu trên để sửa; câu đứng yên, lề trên dưới bằng nhau, thẻ mờ dần ở mép khi cuộn |
| DICT-27 | `c95a43e` | Tách từ tiếng Trung bằng jieba (批复, 介于 không bị tách lẻ), từ đã có luôn giữ nguyên; câu đầu không bao giờ lặp hai lần |
| DICT-28 | `5b0a629` | Bấm từ xanh/đỏ trong câu: popup thẻ từ (đổi nghĩa / Add lại), tìm được từ ở mọi bài; viền xanh đỏ cùng cỡ |
| DICT-29 | `71d9610` | Kéo qua các từ trong câu để tạo cụm: chọn tự bắt trọn từ, thả tay mở popup Add |
| DICT-30 | `91d7103` | Kéo từ bất kỳ đâu (cả trên từ có sẵn) để chọn cụm, nhấn không di chuyển mới là bấm; câu đầu to bằng ô thẻ (22/30, phone 20/28) |
| DICT-31 | `28ef288` | Kéo chọn cụm mở ô A: B như cũ, con trỏ sẵn sau dấu hai chấm để tự gõ nghĩa |
| DICT-32 | `9f2b660` | Popup thẻ có ô gõ nghĩa tuỳ ý (Save/Add/Enter), không chỉ chọn nghĩa từ điển |
| DICT-33 | `8873df2` | Câu gốc của từ lên đầu; dòng định nghĩa trong notes (có dấu :) hay chữ khác hệ không thành câu để bấm |
| DICT-34 | `cc14df6` | Shift/Delete tác dụng lên thẻ dưới chuột cả khi con trỏ gõ còn trong ô sửa (ô nhả con trỏ); nhãn nhắc trên thẻ |
| DICT-35 | `86a7bf3` | Bấm từ trên mọi câu đang hiện (thẻ Lessons đã show, mặt sau flashcard, theater, câu đầu ô sửa) mở popup từ điển; nghĩa sửa thẳng tại chỗ, không ô nhập riêng; từ đơn đã có mở popup để đổi nghĩa, cụm từ vẫn ô A: B; rê sáng từ + nghĩa |
| DICT-36 | `e20ad1e` | Popup từ ở theater, thẻ học, flashcard cũng tải câu ví dụ như trong ô sửa: một popup giống hệt ở mọi màn |
| DICT-37 | `504be8c` | Ô sửa thẻ quay lại nhúng trang từ điển (chinesedictionary.mobi, Bing) như DICT-1; bỏ danh sách từ, câu đầu, kéo chọn cụm, Shift/Delete trong ô sửa; tạo từ chỉ ở câu ngoài màn bằng popup |
| DICT-38 | `d0dfb12` | Giữ Shift rồi kéo: câu thành chữ thường để bôi đen (không sáng/mở từ), thả tay mở ô A: B với con trỏ sẵn sau dấu hai chấm; bỏ dấu câu ở hai đầu cụm; ở theater, thẻ Lessons, flashcard |
| DICT-39 | `aec0764` | Popup từ: Save chỉ hiện khi đã đổi nghĩa, cùng kiểu nút Add; Shift bấm Add/Save dù chuột ở đâu; từ dài không bị ngắt giữa |
| DICT-40 | `5888791` | Bấm nghĩa gợi ý chỉ thêm vào dòng nghĩa (sau dấu phẩy), không lưu; nghĩa đã có trong dòng được viền |
| DICT-41 | `7b097cc` | Popup từ: mỗi nghĩa một dòng (không dấu phẩy), nghĩa gợi ý thêm thành dòng mới; rê chuột vào từ chỉ hiện nghĩa |
| DICT-42 | `c339e9d` | Bấm từ / Shift tạo cụm chạy cả ở Today, task, danh sách nhiều bài (trước bị chặn), từ lưu vào bài gốc của câu |
| DICT-43 | `adf7c9a` | Popup từ: Enter lưu, Shift+Enter xuống dòng, bỏ Shift để lưu, click ra ngoài lưu thay đổi; ô Notes riêng của từ |
| DICT-44 | `4132aa4` | Nghĩa chỉ lặp lại chính từ (passport → passport) không hiện, tra lại theo chiều kia |
| DICT-45 | `59a5528` | Popup từ: bỏ mọi đường gạch, mọi phần thẳng một lề trái; Delete xoá từ đã có (⌘Z lấy lại); tooltip nghĩa giữa dưới từ, chữ lề trái, đệm trên dưới bằng nhau |
| DICT-46 | `53dbe49` | Enter lưu ngay khi popup mở (không cần click vào popup), không chấm thẻ phía sau |
| DICT-47 | `4346d3a` | Click ra ngoài popup/ô sửa chỉ đóng (không play/pause, không chấm, không mở thứ khác); từ vừa tạo/sửa tô màu ngay ở flashcard và theater |
| DICT-48 | `3a55847` | Từ tạo từ câu thế giới của flashcard vào Notes của thẻ đang học (cả Today/task, trước không lưu), câu giữ trong notes của từ; nút Add/Save luôn đặc màu khi rê |
| DICT-49 | `5f98cc4` | Câu ví dụ trong popup từ lấy từ các bài của bạn, không tải từ bên ngoài |
| DICT-50 | `f47dc4c` | Cụm từ dùng chung popup từ đơn: dòng đầu là cụm (sửa được), nghĩa mỗi dòng, Notes, Enter lưu; bỏ hẳn ô A: B ở mọi nơi (ô sửa, ô thêm thẻ, flashcard, sách, câu học) |
| DICT-51 | `71c9e83` | Tải sẵn nghĩa mọi từ của mọi câu đang hiện (cả từ thông dụng): popup mở là đủ, không nháy |
| DICT-52 | `47e260f` | Theo ODH: 🔊 từ đơn phát âm thật (Free Dictionary, Youdao), nhãn cấp độ (HSK, JLPT, TOPIK, CEFR) cạnh từ, định nghĩa tiếng Anh bấm để thêm vào nghĩa |
| DICT-53 | `bda56fb` | Định nghĩa và câu ví dụ từ điển thật qua extension (Cambridge, Youdao, Jisho·Weblio, krdict): trong popup, ô sửa từ và làm câu "nơi khác" của flashcard; extension 1.6.22 |
| DICT-54 | `720132a` | Rà soát: nhớ từ từ điển không có (không tải lại trong phiên), giảm bộ nhớ lưu (400 từ, 8 câu/từ) |
| DICT-55 | `cae72ba` | Mọi hàng định nghĩa có nhãn từ loại; Youdao (Trung) không có thì lấy từ Google hoặc đoán từ định nghĩa |
| DICT-56 | `785d552` | Bỏ phần chọn nghĩa theo từ loại (noun, adj…) trong popup lớn và nhỏ vì đã hiện ngoài danh sách |
| DICT-57 | `f718cea` | Popup từ: bỏ định nghĩa tiếng Anh dài; từ không phải tiếng Anh có thêm hàng gợi ý tiếng Anh (giữ nhãn từ loại) |
| DICT-58 | `516773f` | Popup sửa thẻ: Save, ô nét chữ và trang từ điển cách đều 16px |
| DICT-59 | `e627dc9` | Chữ trong pill gợi ý và nhãn từ loại căn giữa theo chữ hoa/chân chữ, đúng với mọi font |
| DICT-60 | `ccb2184` | Ô ghi chú: Delete ở đầu một dòng nghĩa phụ (lùi dưới từ) đưa dòng đó ra thành dòng chữ thường ngay dưới list, như Delete ở đầu gạch đầu dòng; không còn nối lên dòng trên |
| DICT-61 | `7280ce0` | Popup từ: ô gõ nghĩa và viên nghĩa đang sửa xuống dòng khi dài; Shift+Enter sang nghĩa tiếp theo, Enter lưu; bấm ra ngoài giữ cả nghĩa đang gõ dở |
| DICT-62 | `66a8502` | Popup từ: chữ từ ở dòng đầu (dòng main) chỉ để xem, không gõ được; mọi ô gõ được (câu, bản dịch, Notes…) hiện con trỏ chữ I, mọi chỗ bấm được hiện bàn tay; Speaking: notes và nhân vật hiện bàn tay thay vì dấu hỏi |
| DICT-63 | `805887a` | Popup từ chỉ khớp đúng chữ (funded không còn lấy nghĩa và ✓ của fund); bong bóng nghĩa chia dòng đều, rộng vừa dòng dài nhất (cả extension 1.6.95); pill nháy khi lưu bằng Enter |
| DICT-64 | `eaec584` | Chọn nghĩa trong popup từ: bấm pill luôn thay nghĩa cũ, không bao giờ cộng thêm nghĩa |
| DICT-65 | `c8899f4` | Popup từ: nghĩa mới gõ lên đầu hàng pill; Enter biến nó thành pill (chưa lưu, sửa tiếp được), Enter khi ô trống hoặc Save mới lưu. |
| DICT-66 | `b59412e` | Popup từ: nghĩa gõ mới thay hẳn nghĩa đang có (như bấm pill gợi ý), không cộng thêm. |
| DICT-67 | `0e1d8d9` | Popup từ: nghĩa gợi ý về lúc ô nghĩa trống đang mở thì hiện ngay (con trỏ vẫn ở ô), không phải đợi gõ xong mới hiện. |
| DICT-68 | `0dff716` | Pill nghĩa nháy rõ hơn khi Enter/lưu (phồng lên, tô màu, vòng lan ra), cả pill vừa gõ. |
| DICT-69 | `2363282` | Popup từ: nghĩa bị thay (gõ mới hoặc bấm gợi ý) không mất mà xuống một dòng riêng bên dưới để bấm lại; trùng thì bỏ. |
| DICT-70 | `37e8576` | Hiệu ứng nháy pill nhẹ lại (phồng ít, màu nhạt, vòng mảnh). |
| DICT-71 | `bc3fe0d` | Popup từ: nghĩa tự động về lúc đang gõ hiện ngay khi Enter; chữ đã gõ không hiện lại trong ô và không đẩy pill thụt xuống. |
| DICT-72 | `752d7ea` | Popup từ: các nghĩa gợi ý không có nhãn từ loại (và nghĩa cũ bị thay) xếp cạnh nhau một hàng, hết chỗ mới xuống dòng. |
| DICT-73 | `6e69fbf` | Popup từ: vừa gõ nghĩa mới là pill cũ xuống ngay hàng gợi ý bên dưới (xóa hết chữ thì về lại), không đợi Enter/Save. |
| DICT-74 | `cf032d8` | Popup từ: gợi ý về muộn, pill xuống/lên hàng hiện dần và popup giãn mượt; hàng gợi ý không nhãn bắt đầu từ đầu dòng; nghĩa chính của từ điển về muộn vẫn hiện ở hàng gợi ý. |
| DICT-75 | `7eb988c` | Hiệu ứng pill khi tạo/lưu: viền chuyển xanh lá rồi nhạt dần về, kèm vòng mảnh như bản đầu lan ra 2 nhịp; bỏ phồng và tô nền. |
| DICT-76 | `6df8798` | Vòng nháy của pill về đúng màu ban đầu (màu nghĩa, như trước mọi lần sửa); viền pill vẫn đổi xanh lá. |
| DICT-77 | `7ae8f2d` | Vòng nháy của pill cùng màu xanh lá với viền (cỡ vòng mảnh như bản đầu, 2 nhịp). |
| DICT-78 | `202efa3` | Popup từ: hiệu ứng chỉ còn mờ dần, chỉ cho thứ mới xuất hiện (không trượt, không giãn popup, nghĩa chỉ di chuyển thì không hiệu ứng); mở ô gõ nghĩa là pill cũ xuống hàng gợi ý ngay, không còn dính dưới ô. |
| DICT-79 | `1f74d6e` | Vòng nháy của pill chỉ lan ra 1 nhịp. |
| DICT-80 | `62eaf93` | Popup từ: bỏ hiệu ứng mờ dần khi pill/gợi ý xuất hiện, chỉ giữ nháy khi lưu. |
| DICT-81 | `a5b293d` | Nghĩa từ và dịch máy: từ/câu tiếng Anh → tiếng Việt, mọi ngôn ngữ khác → tiếng Anh (bỏ qua bản lưu cũ tiếng Việt). |
| DICT-82 | `f597ee5` | Popup từ: nghĩa cũ bị thay được giữ ở hàng dưới cả khi mở lại (lưu theo từ, 8 cái gần nhất). |
| DICT-83 | `0a34d42` | Popup từ: gợi ý đã hiện ở hàng dưới được lưu cùng từ, mở lại hiện ngay không chờ tải. |
| DICT-84 | `0980a70` | Popup từ: mọi pill gợi ý có ✕ để xóa hẳn (không hiện lại với từ đó). |
| DICT-85 | `18f1034` | Popup từ: thêm danh sách các câu khác trong bài có từ đó, bấm để nghe (theater nhảy video, Lessons phát đoạn, câu chữ thì đọc). |
| DICT-86 | `8ca0abe` | Danh sách câu trong popup: cùng cỡ chữ, lề 12 px và khoảng cách như ô câu và các phần khác. |
| DICT-87 | `1841823` | Danh sách câu trong popup: mỗi câu một ô giống hệt ô câu, cách nhau 10 px. |
| DICT-88 | `a0df78e` | Danh sách câu trong popup: chung một ô như ô câu, các câu cách 10 px có đường kẻ mảnh. |
| DICT-89 | `1361594` | Popup: câu gốc và các câu khác chung một khung, không gạch ngang, không sửa được, không dịch; bấm là nghe. |
| DICT-90 | `bc505b1` | Popup từ: bấm câu nào phát ngay câu đó; trong theater đọc to câu đó, theater không nhảy sang dòng khác |
| DICT-91 | `f4c5480` | Popup từ: bỏ pinyin trên các câu; rê chuột vào câu (điện thoại: chạm) mới hiện pinyin trong ô nhỏ |
| DICT-92 | `181fe25` | Popup từ: các pill lẻ (không có từ loại) nhảy lên cùng hàng với nghĩa chính nếu còn chỗ, hết chỗ thì xuống dòng; nghĩa chính vẫn giữ màu |
| DICT-93 | `18a4ab5` | Popup từ: đánh số 1., 2., … cho các câu khi có từ 2 câu trở lên |
| DICT-94 | `9131958` | Popup từ: pill nghĩa chính có nền màu nhạt để khác pill đang rê chuột; số 1. 2. cùng cỡ chữ và ngang dòng đầu của câu |
| DICT-95 | `f71fec7` | Popup từ: số 1. 2. viết liền như một phần của câu, cùng kiểu chữ, cỡ và màu |
| DICT-96 | `79e878f` | Popup từ: mỗi câu đánh số là một khối, số cùng chữ với câu, dòng sau thẳng hàng chữ không chui xuống dưới số |
| DICT-97 | `082f7fe` | Popup từ: nghĩa bạn chốt cho từ chưa có thẻ được lưu ngay (mở lại vẫn còn, ở mọi nơi), không cần + Add; + Add chỉ để tạo thẻ |
| DICT-98 | `a7e361b` | Popup từ: số 1. 2. (hoặc loa khi chỉ 1 câu) là nút phát, viền chạy như nút 🔊; câu chỉ đổi màu khi đang phát; bấm chữ trong câu mở popup chữ đó để thêm từ |
| DICT-99 | `21f7b3e` | Popup từ: hộp câu cân lề 4 phía (khoảng 12px tính từ chữ), số sát lề trái, không còn lề trái phải rộng hơn trên dưới |
| DICT-100 | `d87b2d8` | Nhãn từ loại xám luôn ngắn (aux thay auxiliary verb, num, mw…), rê chuột thấy tên đầy đủ; cả popup, ô sửa và mặt sau thẻ |
| DICT-101 | `9e51edb` | Popup từ: pill lẻ luôn nối tiếp trên hàng 🔍/nghĩa chính (cả lúc đang gõ hay chưa có nghĩa), chỉ xuống dòng khi hết chỗ |
| DICT-102 | `985eebb` | Popup từ: ô gõ nghĩa cạnh 🔍 chỉ hiện … cho gọn (rê chuột thấy Type the meaning) |
| DICT-103 | `11c0b98` | Popup từ: ô gõ nghĩa cạnh 🔍 hiện Typing… thay cho … |
| DICT-104 | `c26d145` | Popup từ: dấu … của Typing… chạy lần lượt như Translating… |
| DICT-105 | `078c13c` | Notes của từ: dòng dán vào có chứa từ đó (vd 拉小提琴: kéo đàn) không bị lấy làm câu của thẻ nữa, ở lại trong Notes |
| DICT-106 | `954cb97` | Notes của từ: chỉ lấy dòng Notes làm câu khi thẻ chưa có câu; thẻ có câu thì Notes giữ nguyên |
| DICT-107 | `ec1b318` | Popup từ: số câu là nút tròn (vòng sound tròn), khoảng trước/sau số cân (13/9px), câu chỉ hover từng từ như ngoài, bỏ click tạo popup và bỏ pinyin cả câu (cả tiếng Nhật) |
| DICT-108 | `bbdfa1b` | Popup từ: câu đang phát chạy karaoke như Speaking (chữ đang đọc sáng nền, theo giọng hoặc thời gian video), bỏ vòng quanh số |
| DICT-109 | `970e4fc` | Popup từ: hàng 🔍 và các nhóm verb/adv… đều cách 10px, mở 🔍 gõ không còn dồn lên (ô pill lẻ ẩn làm mất margin) |
| DICT-110 | `95aa8d7` | Popup từ: câu đơn (có loa) tràn dòng về sát lề trái; ô gõ nghĩa có chữ thì viền như pill, chữ đúng vị trí pill sau khi lưu |
| DICT-111 | `0db54f2` | Popup từ: mọi phần cách nhau 16px; kính lúp hóa Typing… khi gõ, chữ gõ không còn viền |
| DICT-112 | `84925e6` | Popup từ: pill đã xóa không quay lại; nghĩa dòng Notes kiểu 'jǔjué – nhai' chỉ hiện 'nhai' |
| DICT-113 | `fbc004b` | Popup từ: gõ nghĩa ngay trong ô xám của kính lúp; khoảng 16px đều theo phần nhìn thấy (chữ, đuôi g/j/q/y, chữ Hán) |
| DICT-114 | `aebf57d` | Popup từ: nghĩa thành thẻ trắng đánh số 1, 2… có ✕ và dòng gõ nghĩa mới, gợi ý thành dải chip bên dưới; gõ là thêm nghĩa chứ không thay; ✕ xóa được ngay cả khi đang gõ hay đang sửa nghĩa đó; câu đang phát màu hổ phách, không trùng xanh |
| DICT-115 | `8958e61` | Karaoke câu trong popup gạch chân màu đang phát (không trùng nền vàng của từ); phát xong trong theater nút và chữ về bình thường; pinyin của từ trong dòng Notes (放心: fàngxīn – yên tâm) bị bỏ hẳn khỏi dữ liệu nên sửa được |
| DICT-116 | `0a73a10` | Popup: nghĩa đã chọn là pill xanh nằm ngay trong dòng loại từ của nó (✕ ở góc, bấm để sửa tại chỗ); 🔍 để gõ nghĩa mới; mỗi loại từ một dòng, nhãn đầu dòng, pill chạy tiếp và xuống dòng sát mép trái |
| DICT-117 | `8f8399b` | Câu đang phát trong popup màu xanh lá; karaoke trở lại kiểu nền như cũ, đổi sang xanh lá nhạt (khác vàng của từ); hover số câu không còn nền tròn |
| DICT-118 | `7f82d8d` | Popup trở lại kiểu thẻ nghĩa đánh số (B+C), dòng gõ nghĩa mới có kính lúp 🔍; gợi ý mỗi loại từ (NOUN, VERB…) bắt đầu một dòng riêng, nhãn đầu dòng, pill chạy tiếp và xuống dòng sát mép trái |
| DICT-119 | `6d7d92a` | Popup: nghĩa đã chọn là pill xanh nằm sau kính lúp 🔍 (không còn thẻ trắng đánh số), ✕ ở góc pill, bấm để sửa; bấm 🔍 mở ô hình pill để gõ thêm; gợi ý mỗi loại từ vẫn một dòng |
| DICT-120 | `7f69dd7` | Popup: pill nghĩa nằm trong khung trắng; chỗ gõ (Typing…) đứng ngay sau 🔍, trước các pill, rộng cố định để pill không xê dịch khi gõ |
| DICT-121 | `4e01179` | Popup: chỗ gõ chỉ rộng bằng chữ Typing…, không còn khoảng trống thừa trước pill |
| DICT-122 | `c5e66ef` | Popup: chỗ gõ Typing… sát ngay sau 🔍, pill chạy tiếp và xuống dòng sát mép trái (dưới cả 🔍) như các dòng NOUN |
| DICT-123 | `cf2a217` | Popup: chỗ gõ chiếm phần trống dòng đầu nên pill dòng đầu dồn về cuối; gõ dài mới đẩy pill xuống; pill tràn xuống dòng sát mép trái |
| DICT-124 | `9ce6c1e` | Popup: mọi pill (nghĩa và gợi ý) dàn đều kín dòng, chữ nằm giữa pill; chỗ gõ rộng bằng Typing…; bỏ CSS thừa |
| DICT-125 | `19af649` | Popup: pill giữ độ rộng tự nhiên (không giãn), chữ căn giữa trong pill, nghĩa dài nhiều dòng căn giữa từng dòng |
| DICT-126 | `c757a62` | Màu khi phát ngược màu chính: Lessons (xanh dương) phát xanh lá, Vocabulary (xanh lá) phát xanh dương; karaoke tô nền nhạt cùng màu đó |
| DICT-127 | `6e8b2ac` | Popup: chữ trong pill căn đều hai bên (nghĩa nhiều dòng), dòng cuối và nghĩa một dòng căn giữa |
| DICT-128 | `8ca2de8` | Popup: chữ trong pill căn đều kiểu Word (Ctrl+J): các dòng kín hai bên, dòng cuối nằm bên trái |
| DICT-129 | `d2d5aba` | Popup: mọi pill một kiểu căn: căn đều và nằm giữa (dòng kín hai bên, dòng cuối và nghĩa một dòng ở giữa) |
| DICT-130 | `484c064` | Popup: trở lại căn đều kiểu Word như ảnh (dòng cuối bên trái); đã đo chữ cân đều trên-dưới, trái-phải trong pill |
| DICT-131 | `d6c9bf7` | Popup: ô gõ Typing… chỉ hiện khi bấm 🔍; Typing… cùng một kiểu căn dòng nên không còn nhảy dòng khi có/không có chuột |
| DICT-132 | `2e0c4f0` | Khung nghĩa trong popup: mọi khoảng đều 6px (lề, ô trắng → loại từ, giữa các dòng, giữa các pill); kính lúp cách đều 10px trong ô trắng |
| DICT-133 | `67edf21` | Popup: bỏ 4px bù đuôi chữ dưới pinyin, khung nghĩa cách pinyin 16px như các vùng khác |
| DICT-134 | `f52a94d` | Popup: chưa có nghĩa thì hiện sẵn Typing…; gõ dài thì chữ chạy ngay sau 🔍, xuống dòng về sát lề trái |
| DICT-135 | `a9486e3` | Popup: bỏ nền xám của vùng nghĩa và thanh trắng chứa 🔍; pill giữ nguyên |
| DICT-136 | `5151c4b` | Popup sau khi bỏ nền: dòng gợi ý cuối → khung câu và dòng 🔍 khi chưa có nghĩa đều cách 16px như các vùng khác |
| DICT-137 | `b2264e1` | Popup: pill gợi ý có lại nền xám nhạt sau khi bỏ khung; bỏ các chỉnh khoảng cách cho dòng chữ trơn |
| DICT-138 | `ea4dd65` | Popup: chữ Hán → pinyin 10px, đuôi chữ pinyin → pill 16px như các vùng khác |
| DICT-139 | `bce0087` | Popup: chữ Hán → pinyin 12px, chân pinyin → pill 16px, pinyin cân giữa |
| DICT-140 | `df89b8b` | Popup: chữ Hán → pinyin và chân pinyin → pill đều 14px |
| DICT-141 | `40f8629` | Popup: pinyin nằm chính giữa chữ Hán và phần nghĩa, đo theo nét chữ thật trên từng máy (trên = dưới) |
| DICT-142 | `3265463` | Popup: nghĩa mới gõ hoặc chọn lên đầu thành nghĩa chính (xanh), các nghĩa khác xám; Enter xong ẩn Typing… |
| DICT-143 | `67ff148` | Popup: ô Typing… rộng đúng bằng chữ, 🔍 → Typing… và … → pill đều 6px |
| DICT-144 | `b1800ce` | Pill nghĩa toàn app cao 32px, bo 16px, lề 12px, chữ 17px (popup và ô sửa từ như nhau) |
| DICT-145 | `211ac69` | Đổi giới hạn ngày làm buổi học kết thúc thì không còn bóng hàng 🆕 ⏳ ✅ nổi lên 2 giây |
| DICT-146 | `040b75b` | Popup từ: khung câu ví dụ và Notes cách các phần xung quanh 14 px (trước 16 px) |
| DICT-147 | `16f64cb` | Popup từ: câu ví dụ tiếng Nhật không hiện furigana trên câu, giống tiếng Trung không hiện pinyin |
| DICT-148 | `ea14c5f` | Popup từ: di chuột vào câu ví dụ không còn làm popup trượt đi; khung câu và Notes cách 15 px |
| DICT-149 | `03ee70e` | Popup từ không nhảy lên góc trên khi chữ đã bấm bị vẽ lại (phụ đề đổi dòng) |
| DICT-150 | `8604dfb` | Ô gõ nghĩa trống: vạch nhấp nháy không còn bị nút kính lúp che |
| DICT-151 | `163c8e9` | Ô gõ nghĩa: bấm vào giữa chữ thì con trỏ đặt đúng chỗ, không nhảy về cuối |
| DICT-152 | `df20cd4` | Popup từ: nghĩa dài vẫn nằm cạnh kính lúp, xuống dòng trong ô, không tách thành hàng riêng |
| DICT-153 | `7af91fb` | Popup từ: bấm ✓ chỉ lưu nghĩa của pill có màu (pill đầu), pill xám bên cạnh không lưu |
| DICT-154 | `21ed36b` | Popup từ: gợi ý không có từ loại (như cause) nằm cùng hàng 🔍, ngay sau pill nghĩa |
| DICT-155 | `5439d33` | Popup từ: chữ đang gõ cách đều 6 px hai bên (🔍 và pill) |
| DICT-156 | `7cd465d` | Popup từ: bỏ nút 🔍 tròn, 🔍 nhỏ ở góc trên trái pill chính như ✕; pill nhiều dòng bo 12 px như khung câu |
| DICT-157 | `2f674aa` | Popup từ: bỏ 🔍 ở góc pill; bấm vào chữ đầu popup để gõ nghĩa mới |
| DICT-158 | `05064a4` | Popup từ: con trỏ bàn tay trên chữ đầu; bỏ hẳn 🔍 khi gõ nghĩa mới, chỉ còn Typing… |
| DICT-159 | `27268d9` | README: nghĩa đang gõ bắt đầu từ mép trái (không còn 🔍) |
| DICT-160 | `280107a` | Popup từ: chữ Typing… nằm ngang hàng với chữ trong pill nghĩa |
| DICT-161 | `0aedcb7` | Popup từ: chữ Typing… to bằng chữ trong pill nghĩa |
| DICT-162 | `aca8360` | Popup từ: chữ Typing… cỡ 18 px, ngang hàng chữ trong pill |
| DICT-163 | `da3bc21` | Popup từ: gõ nghĩa mới trong bong bóng nhỏ dưới chữ đầu, lưu xong mới thành pill |
| DICT-164 | `fc7970b` | Popup từ: chữ Typing… trong bong bóng cỡ bằng chữ pill |

Hàm chính: `showDictSite`, `hideDictOverlay`, `dictUrlFor`, `ownDictCardHtml`, `openWordFloat`, `sentenceWordAt`, `ownDictLookup`, `ownDictFetch`, `ownDictPrefetch`.

### DICTLOAD: Tải trước trang từ điển
| Mã | Commit | Là gì |
|---|---|---|
| DICTLOAD-1 | `7b097cc` | Trang từ điển của thẻ đang hiện và thẻ kế tiếp (Lessons, flashcard, theater) tải sẵn trong ô sửa ẩn, đúng kích thước; mở ô sửa dùng lại trang đã tải, không tải lại |
| DICTLOAD-2 | `8d03895` | Từ điển (tải trước và trong ô sửa) nhận mọi câu đang hiện trên thẻ + ghi chú cùng ngôn ngữ |
| DICTLOAD-3 | `0d8421e` | Bảng: chỉ tải trước từ điển của các hàng đang thấy khi ngừng cuộn (tối đa 6), không tải hàng loạt lúc cuộn |
| DICTLOAD-4 | `31c3716` | Kích thước khung từ điển cho phần tải trước nhớ theo cỡ cửa sổ, không đo lại (bắt tính bố cục) mỗi lần chấm thẻ |

Hàm chính: `dictLoad`, `dictSlot`, `dictFit`, `showDictSite`, `hideDictOverlay`, `preloadCardDict`, `preloadVocabDict`, `rowDictText`, `dictPreloadObserver`.

### DATA: Dữ liệu thẻ (Q/A)
| Mã | Commit | Là gì |
|---|---|---|
| DATA-1 | `961cf80` | Thẻ có Q và A; thẻ dịch chuyển sang Vocabulary; dán bài tự dịch câu thành từ vựng (V1) |
| DATA-2 | `c87d38e` | Chỉ học chính ngôn ngữ: A là bản dịch thì vào notes; câu kèm bản dịch giữ làm thẻ câu; bỏ tự dịch câu khi dán |
| DATA-3 | `28401a5` | Bỏ hẳn code thẻ dịch: câu dán kèm bản dịch vào notes ngay khi tạo; gộp một lần mỗi máy; bỏ gộp khi nạp/lưu, hộp thoại chuyển sang Vocabulary, bộ thẻ dịch |
| DATA-4 | `876d8af` | Chỉ còn Q và notes: mọi A (cả câu trả lời mẫu Speaking) vào notes, một lần mỗi máy; bỏ ô Answer; mọi mode: mặt trước Q, Show ra notes |
| DATA-5 | `3f33aa9` | Bỏ bước chuyển đổi một lần và mọi code xử lý dữ liệu A cũ; ô nghĩa chỉ còn cho từ bên Vocabulary |
| DATA-6 | `4fe949e` | A giữ lại như trước, viết trong một ô: dòng `/câu hỏi` rồi các dòng trả lời; chỉ bản dịch vào notes (khi dán hoặc khi gõ trong ô sửa) |
| DATA-7 | `1d418a1` | Không học dịch ở đâu cả: bỏ ⇄ (nghĩa trước), Translate to khi nhập, phần Translation trong Tests; câu và câu trả lời vẫn lưu như trước, không có code gộp |
| DATA-8 | `d8ccbdb` | Chỉ một ô `/Q, rồi A` + Notes ở mọi chỗ nhập: bỏ ô Answer của ＋ và ô Meaning của trình sửa từ Vocabulary; không có code gộp |
| DATA-9 | `f9e5447` | Dán bài không tự tạo từ: dòng `từ: nghĩa`, bullet, bản dịch, tiêu đề nằm nguyên trong notes của thẻ gần nhất |
| DATA-10 | `9b3cf86` | Ô /Q tự thêm / ở dòng đầu khi có dòng thứ hai (ô sửa thẻ, sửa từ, ＋) |
| DATA-11 | `7e54b58` | Ô thẻ (sửa thẻ, sửa từ, ＋): dòng câu hỏi tô màu của bên, dấu / không vẽ ra, thẳng lề |
| DATA-12 | `ac10946` | Bỏ luật /: xuống dòng 2 lần liên tiếp thì phần trên thành Q, sau đó xuống dòng bình thường; xoá hết đáp án thì về câu thường |
| DATA-13 | `551decf` | Bỏ hẳn /: Q đánh dấu bằng ký tự vô hình (do 2 lần xuống dòng tạo ra), / gõ hay dán đều là chữ thường |
| DATA-14 | `8529b6f` | Mở ô sửa là dòng Q có màu ngay; bỏ đoạn dọn ký tự đánh dấu trong cleanText |
| DATA-15 | `76fd44b` | Bỏ tự dọn: không làm sạch/nối/ghép khi mở app hay mở bài, không tự chuyển thẻ↔từ hay xoá trùng khi lưu; giữ chuyển định dạng tiến độ và bỏ mốc giờ khi không có video |
| DATA-16 | `11b9bb7` | Không tự lưu gì: bỏ xoá bài rỗng, chuyển tiến độ chỉ trong bộ nhớ, bài không video chỉ hiển thị như Speaking (giữ mốc giờ) |
| DATA-17 | `31ff949` | Ô thẻ: hết dòng trống thừa sau khi xuống dòng 2 lần thành Q (ô từ, ô thêm thẻ); ô sửa thẻ Lessons chỉ tô màu dòng Q, không tô dòng nghĩa |
| DATA-18 | `59a5528` | Thẻ có video cũng dùng ô Q/A chung (trước chỉ có câu) |
| DATA-19 | `0091022` | Ghi chú của từ là các dòng con dưới dòng `từ: nghĩa` trong Notes thẻ (một loại notes duy nhất); notes riêng cũ chuyển vào khi lưu |
| DATA-20 | `673d6cc` | Delete giống nhau ở popup, ô sửa thẻ, ô sửa từ (khi không gõ trong box) |
| DATA-21 | `de572ec` | Mỗi nghĩa một dòng trong mục của từ ở Notes (không dùng dấu phẩy để tách); dấu phẩy thuộc về nghĩa; tiến độ giữ nguyên |
| DATA-22 | `330101e` | Ô sửa thẻ Lessons cùng kiểu thẻ: câu + bản dịch xanh, loa góc trên, Notes nền xám |
| DATA-23 | `e8979d4` | Notes: Shift+Enter 1 lần trong mục từ = nghĩa tiếp (thẳng cột nghĩa đầu), 2 lần = mục mới |
| DATA-24 | `a6644c1` | Bỏ hẳn chuyển thẻ giữa Lessons và Vocabulary: phím W, nút 字 trên thanh chọn, W trong Words, tự chuyển khi điền nghĩa |
| DATA-25 | `c2fad5c` | Shift+Enter trong ghi chú không còn làm khoảng sau dấu ":" rộng gấp đôi |
| DATA-26 | `b67d006` | Notes: bỏ căn cột nghĩa; nghĩa thêm và mục mới cách đều nhau (ô gõ và danh sách); README viết gọn luật 2.10, 3.10, 7.2 và dọn luật lỗi thời |
| DATA-27 | `de174f9` | Ghi chú: mọi dòng (dòng xuống, nghĩa thêm, mục mới) cách đúng một giãn dòng, bỏ khoảng 6px thêm |
| DATA-28 | `ca4bd69` | Notes: Shift+Return một lần là mục mới, hai lần liên tiếp là nghĩa tiếp theo trong cùng mục |
| DATA-29 | `bd3e9a5` | Notes: Shift+Return tạo dòng cùng loại với dòng đang đứng, bấm thêm lần nữa thì đổi qua lại mục mới ↔ nghĩa tiếp |
| DATA-30 | `9715139` | ⚙️ Settings → 🧹 Clean up: dòng notes tự chép, thẻ rỗng, bản dịch lưu thừa, dung lượng; tải backup trước, Undo 1 phút; sửa lỗi coi câu ngữ cảnh riêng của từ là bản sao |
| DATA-31 | `79d1988` | Duplicates gộp vào 🧹 Clean up (bỏ tab và nút riêng): danh sách trùng với ✕ và Keep one nằm trong Clean up |
| DATA-32 | `10d135f` | Sửa lỗi nặng: lưu editor từ ghi dòng pinyin vào câu tiếng Trung (mỗi lần lưu dồn thêm). Pinyin giờ không sửa/không lưu; tự dọn câu đã hỏng một lần (có backup), thêm vào Clean up |
| DATA-33 | `8292638` | Bỏ hẳn tự viết hoa / tự sửa chữ: mọi ô nhập trong app và extension (1.6.70) tắt autocapitalize và autocorrect |
| DATA-34 | `ef45286` | Sửa mất dữ liệu khi đổi Easy/Medium/Hard: từ tra/thêm ở câu gộp giữ lại, trả về đúng câu chứa từ; tiến độ mỗi mức vẫn riêng |
| DATA-35 | `c94d3fc` | Câu gộp đồng bộ hết về câu gốc: xoá từ thì câu gốc cũng xoá, sửa chữ thì câu gốc tương ứng được sửa |
| DATA-36 | `83b78b7` | Sửa bug câu nhảy lung tung giữa Easy/Medium/Hard (DATA-35 làm câu đầu nuốt cả đoạn gộp): chỉ trả chữ sửa về khi nằm gọn trong một câu; bài đã hỏng tự sửa khi mở (tách câu bị nuốt, bỏ câu trùng, giữ từ) |
| DATA-37 | `50fc2b2` | Sửa tiếp: bài đã hỏng được dọn mỗi khi mở (dữ liệu trong máy không đi qua bước kiểm tra lúc nạp); câu dài trùng được xét trước các câu ngắn cùng giây |
| DATA-38 | `4fb5933` | Sửa màu từ sau khi đổi mức: đoạn gộp dùng danh sách từ cũ (trước khi đổi) nên từ của chính nó hiện xanh dương như từ chỗ khác; giờ làm mới ngay khi đổi mức và khi thêm từ |
| DATA-39 | `877404b` | Kiểm tra: phần dọn câu trùng/bị nuốt chỉ chạy trong một bài, không đụng sang bài khác khi học All lessons hay task |
| DATA-40 | `2d641e9` | Điểm chấm ở Easy/Medium/Hard không mất khi đồng bộ giữa máy/tab đang ở mức khác: gộp lấy lần chấm mới nhất của từng câu và từng đoạn gộp; căn lại hàng 🔍 (nhãn thẳng hàng đầu, ô gõ xuống dòng khi chật) |
| DATA-41 | `fc268fb` | Luật ✅ mới: nghe đủ 100 lần (chỉnh 25–200 trong ⚙️, thay "Done after N Good") + lần chấm cuối Good; chưa đủ thì Good = mai ôn tiếp; thẻ ✅ theo luật cũ giữ nguyên ✅; số lần nghe lưu trong lịch ôn của thẻ |
| DATA-42 | `18e1b3f` | Bỏ tự tải file backup trước khi dọn dẹp (Clean up) và trước hai lần sửa tự động lúc mở app (pinyin, notes); Undo vẫn dùng được |
| DATA-43 | `a438216` | Bộ đếm nghe thành trái tim đầy dần từ dưới lên (đỏ → vàng → xanh) + số 37/100; mỗi lần nghe hồi máu: tim đập, vòng xanh toả ra, +1 bay lên, tia sáng xanh; mọi mode |
| DATA-44 | `5f15ed9` | Trái tim đếm nghe ra góc trên bên trái, dưới lá cờ, ở mọi mode (Speaking, flashcard, Interpreter; YouTube vẫn ở góc video), không nằm cạnh/dưới 🆕⏳✅; điện thoại dời bảng Notes xuống cho khỏi đè |
| DATA-45 | `cd595e5` | Speaking và flashcard quay lại thanh 🎧 ngang dưới 🆕⏳✅ (DATA-43/44 chỉ dành cho theater) |
| DATA-46 | `d8defa5` | Luật chấm mới: Good và Again đều quay lại sau 1 ngày; mỗi lần Again cộng thêm 10 lần nghe cho mốc Done (không trần 100); bỏ setting Again returns |
| DATA-47 | `1ab1ff9` | One translation per video line everywhere (yours, notes, then machine in the chosen language); editor fills while open and stays in its popup when the list redraws |
| DATA-48 | `9ce3c8d` | Done review: 10 listens (amber 0/10) before a Good rests it 7 days, otherwise next day; extra/revFrom/revWait survive reload |
| DATA-49 | `6a194a5` | Good -10 / Again +10 listens to Done (goal at least 10); task no longer waits for Again cards the same day; no 30 min text |
| DATA-50 | `82a9cc0` | Delete key ignored when repeating, composing, synthetic, within 0.5 s of another key, or followed by typed text |
| DATA-51 | `425b33c` | Done mới: sau khi Done cần tổng 30 lần nghe qua các lượt ôn, mỗi Good −5 và đi 7 ngày; Good khi đã nghe đủ thì tự xoá thẻ (Vocabulary chỉ thẻ đó, có Undo); Again về học lại |
| DATA-52 | `cf23bbd` | Âm thanh thẻ dừng đúng câu: xoá dòng thì ghi điểm kết thúc lên dòng trước; đoạn phát không dài quá độ dài câu |
| DATA-53 | `310ffef` | Số lần nghe để Done mặc định 50 (trước 100), máy đang để 100 tự chuyển 50 |
| DATA-54 | `b8ad565` | Lá cờ trong bể nước không nhô lên khỏi mép thanh khi nước đầy |
| DATA-55 | `d9e4c80` | Bài có cờ thứ 2 (ngôn ngữ phụ đề, khi khác ngôn ngữ tiếng), lưu cùng bài; cờ nhỏ ở chân cột cờ chính, chưa chọn thì hiện + khi trỏ |
| DATA-56 | `1a01d90` | Cờ phụ đề chỉ có ở bài có video YouTube; bài không video và Vocabulary giữ một cờ |
| DATA-57 | `6f7de5b` | Bỏ cờ thứ 2 (DATA-55, 56): ngôn ngữ đọc chính tả chọn ở camera thay vì ở cờ bài |
| DATA-58 | `e1cea5a` | Chế độ tự hủy 💣 trong ⚙️ (Tắt/7/14 ngày, cho mọi bài): tính từ ngày học bài lần đầu, hết hạn mà còn thẻ chưa học lần nào thì xoá hẳn bài; 2 ngày cuối có huy hiệu 💣 đỏ trên ô bài và thông báo mỗi ngày |
| DATA-59 | `ca3f5e3` | Tự hủy thêm mốc 3/5/7/10/14/21/30 ngày (2 hàng 4 nút); huy hiệu 💣 cả ở Up next, ô Today ở thanh bên và khung Today |
| DATA-60 | `e649f30` | Clean up: pinyin trong dòng từ điển bỏ gọn (còn 1 gạch), dòng tải lại từ từ điển cũng tự làm sạch nên không quay lại |
| DATA-61 | `f9470d5` | ⚙️: hàng font mỗi ngôn ngữ luôn một dòng (co lại khi có thanh cuộn, không xuống dòng); tự hủy thành 1 hàng 8 số (Off 3 5 7 10 14 21 30) |
| DATA-62 | `bd21a9c` | Tự hủy chỉ còn Off · 7 · 14 · 21 · 30, hàng 5 nút rộng rãi |
| DATA-63 | `45dcf0b` | Nút 💣 trên đầu mỗi bài (Lessons + Vocabulary): tự hủy riêng cho từng bài |
| DATA-64 | `0688e95` | 💣 thành huy hiệu nhỏ góc trên phải nút Delete, chỉ hiện số (không 'd'), menu ⚙️ cũng chỉ số |
| DATA-65 | `cc33fb3` | Menu 💣 bỏ lựa chọn theo Cài đặt (Off · 7 · 14 · 21 · 30), huy hiệu dùng lại d/h, menu mở dưới nút Delete |
| DATA-66 | `b909e62` | Số Off/7/14/21/30 trong ⚙️ nhỏ lại 16px (luật CSS cũ bị đè) |
| DATA-67 | `95ed54d` | Hover của Self-destruct trong ⚙️ phủ cả hàng số bên dưới |
| DATA-68 | `128e83b` | Ô bài trong danh sách luôn có 💣 thời gian còn lại khi đang đếm (đỏ 2 ngày cuối); sửa lỗi danh sách khi chưa mở bài |
| DATA-69 | `18883ec` | 💣 trên ô bài chuyển sang góc trên phải (cạnh số từ mới nếu có) |
| DATA-70 | `9795f85` | 💣 trên ô bài gom vào cuối thanh tiến độ: chữ nhỏ xám, đỏ nhấp nháy 2 ngày cuối |
| DATA-71 | `da529b7` | 💣 không nền trượt trên thanh tiến độ của ô bài theo thời gian đã trôi, nhấp nháy 2 ngày cuối |
| DATA-72 | `3edfed2` | Bom trên thanh ô bài vẽ bằng SVG, thân bom căn đúng tâm thanh trên mọi máy |
| DATA-73 | `04881cf` | Thanh ô bài thành dây ngòi: chấm đầu, 💥 cuối, đoạn bom đã qua xám như dây cháy |
| DATA-74 | `c1f5502` | Dây ngòi đẹp hơn: đoạn đã cháy là nét tro mảnh đứt quãng, đỏ cam ngay sau bom; thanh tiến độ bắt đầu từ bom |
| DATA-75 | `364efba` | Dây ngòi kiểu A: đoạn bom đã qua chỉ mờ đi (vẫn thấy màu tiến độ), chấm xanh đầu, 💥 cuối |
| DATA-76 | `c1b7b83` | Kiểm tra tự hủy: nút 💣 cập nhật khi mở bài (điện thoại), bom sáng hơn ở chế độ tối, tắt nhấp nháy khi giảm chuyển động |
| DATA-77 | `0a4c333` | Bài còn ≤ 2 ngày được xếp đầu Up next với đủ thẻ mới để cứu bài; chip 💣 trong Up next chữ trắng |
| DATA-78 | `f77c7e6` | Tắt/bật hay đổi số ngày không còn gia hạn; menu 💣 của bài ẩn các mốc đã qua; ⚙️ hỏi trước khi bật làm bài quá hạn |
| DATA-79 | `c9acb31` | Bài quá hạn nổ ngay khi rời bài hay đổi màn hình (không chờ mỗi giờ); bật ở ⚙️ làm bài quá hạn thì nổ ngay sau khi đồng ý |
| DATA-80 | `ca9cb2e` | Clean up: nút Keep one of each giữ một bản cho mọi nhóm trùng cùng lúc, một lần Undo (Lessons + Vocabulary) |
| DATA-81 | `57dc164` | Dán danh sách đánh số (1 What…, 2 How…): bỏ số đầu dòng khi ít nhất hai dòng có số; thẻ cũ được sửa một lần |
| DATA-82 | `0fc22e4` | Cờ thống nhất: bài thường chốt 1 cờ cho cả bài (theo chữ viết của đa số câu, chốt khi có thẻ đầu tiên hoặc lần mở đầu của bài Auto cũ) và mọi thẻ theo cờ đó; YouTube giữ cờ tiếng + cờ phụ đề chọn lúc nhập; nhận tiếng Việt chuẩn hơn (café không còn thành tiếng Việt) |
| DATA-83 | `c2a5de2` | Bài đã xoá không bao giờ tự quay lại: bản cũ lưu muộn hay bản từ máy khác tới sau đều bị bỏ, lệnh xoá luôn thắng khi đồng bộ; chỉ khôi phục backup hoặc nhập lại file bài mới đưa bài về |
| DATA-84 | `04cf015` | Đồng bộ gộp theo từng thẻ: thẻ Vocabulary (cả từ lẻ của bài) đã xoá không quay lại, chữ của mỗi thẻ lấy theo máy sửa thẻ đó sau cùng, từ thêm ở cả hai máy đều giữ; thêm hay sửa từ ở câu có ghi chú chữ thường không còn làm mất các từ cũ của câu |
| DATA-85 | `ea1c245` | Từ/thẻ lưu vào bài khác hệ chữ (extension, trang đọc, ＋ Add ở Lessons và Vocabulary) tự sang bài chị em "Tên · cờ" (English · 🇰🇷), tạo mới nếu chưa có; toast báo đi đâu |
| DATA-86 | `f93f10c` | Dọn thẻ cũ nằm sai bài: khi mở app, thẻ và từ khác hệ chữ của bài chuyển sang bài "Tên · cờ", giữ tiến độ, số lần nghe, ghi chú, thẻ định nghĩa/ví dụ và từ điển; bài video giữ nguyên; bài chị em có id cố định nên hai máy không tạo trùng; đoán ngôn ngữ có bộ nhớ đệm |
| DATA-87 | `01ec445` | Notes: bấm nhanh Shift+Return hai lần (trong 0,4 s) thì dòng trống mới ra khỏi danh sách thành text thường, như Backspace |
| DATA-88 | `7bc2153` | Ngôn ngữ thẻ: câu hỏi chữ Latin mà đáp án chủ yếu Hàn/Nhật/Trung thì tính theo đáp án (cờ, giọng, dictate, bài chị em); mở app thấy đa số thẻ khác cờ thì đổi cờ bài |
| DATA-89 | `998c45d` | Nhiều dấu cách liền nhau được giữ nguyên khi lưu, hiện và mở lại (mọi ô gõ); trong Notes dòng thường và dòng bullet cao bằng nhau, đổi qua lại không làm dòng dưới nhảy |
| DATA-90 | `1f51bf3` | Tab dán vào ô (いつも通り⇥평소처럼⇥As usual) giữ thành khoảng rộng 4 dấu cách ngay khi sửa, khi lưu và mở lại, thay vì gộp thành một dấu cách; mọi ô, Lessons và Vocabulary. Check: theater một view bỏ seek thừa khi Show, lưu tốc độ giọng an toàn hơn |
| DATA-91 | `3ad1a70` | Dán vào ô nhỏ (từ, cách đọc/pinyin/romaji, nghĩa, pill, ô 🔍) chỉ lấy chữ trơn: bỏ màu, font, tab, xuống dòng, dấu cách thừa (ô nghĩa giữ mỗi nghĩa một dòng); ô câu/dịch vẫn giữ khoảng cách nhưng bỏ khoảng trống ở hai đầu; Notes giữ nguyên như dán |
| DATA-92 | `ccafde3` | Dán vào mọi ô Notes (Lessons, trình sửa thẻ, popup từ, Vocabulary) giữ đậm/nghiêng/gạch chân/gạch ngang/danh sách như câu hỏi và câu trả lời, bỏ màu/font/cỡ; dán chữ không định dạng vẫn giữ dấu cách và Tab. Chỉ còn 3 kiểu dán: định dạng cơ bản, chữ trơn, nguyên văn (Import) |
| DATA-93 | `f62d2df` | Bài đã xóa không sống lại qua sync: máy còn giữ bản cũ (lâu không mở, hoặc vừa học bài đó) thấy trên cloud bài đã xóa thì tự xóa bản của mình, không gửi ngược lên nữa; chỉ khôi phục backup hoặc import lại file mới đưa bài về |
| DATA-94 | `89226ad` | Notes chỉ là notes: không dòng nào trong Notes bị lấy làm bản dịch, chuyển sang ô dịch hay bị giấu đi nữa; mọi dòng hiện đủ ở mọi nơi (theater, ☰ Full, flashcard, Vocabulary). Bản dịch là câu trả lời của thẻ hoặc dịch máy; câu trả lời chỉ là bản sao một dòng Notes thì không hiện làm bản dịch |
| DATA-95 | `4a09b09` | Check all: 0 comment, 0 hàm/hằng chết, 0 px lẻ, lint sạch; gọn lại chỗ chọn bản dịch câu của Vocabulary (chỉ dùng câu trả lời của thẻ) |
| DATA-96 | `4d25b58` | Nhập video YouTube, menu "With translation": phụ đề có sẵn và "Translate automatically →" theo thứ tự cờ (Chinese, Korean, Japanese, English, Vietnamese), bỏ ngôn ngữ trùng phụ đề |
| DATA-97 | `df4f401` | Nhập YouTube (app và extension) và dán câu vào bài: bản dịch của câu video vào ô dịch, không còn vào Notes; dán câu mới không còn xóa bản dịch đã có của các câu video trong bài |
| DATA-98 | `369347c` | Notes: dòng thường gõ dưới dòng "A: B" (Shift+Return) giữ là dòng riêng khi lưu, không còn bị nối vào nghĩa thành "A: B C" (trình sửa thẻ và ô ＋, Lessons và Vocabulary) |
| DATA-99 | `7b2a9c3` | Sửa tiếp DATA-98: gõ "A: B" rồi Shift+Return phía trên một dòng ghi chú có sẵn, dòng cũ cũng giữ riêng (trước bị nối liền "…B.C…" vào bullet) |
| DATA-100 | `3840910` | Shift+Return giữa dòng của một bullet: lần nhấn thứ hai (nhanh → dòng thường, chậm → dòng nghĩa) giờ mang theo phần chữ phía sau, không còn chèn bullet rỗng |
| DATA-101 | `ecb72e6` | Bỏ hẳn tính năng 💣 tự hủy bài (cài đặt, ngòi trên thư mục, huy hiệu, chip Today, ưu tiên cứu bài) |
| DATA-102 | `73474ef` | Bài từ YouTube: chọn 简/繁 thì luôn chuyển chữ, kể cả khi phụ đề chỉ ghi "tiếng Trung" mà thật ra là phồn thể |
| DATA-103 | `0284089` | Hộp YouTube: bấm đúp 简/繁 = chuyển chữ rồi tạo bài không nghĩa (như Subtitles only), giống bấm đúp ở trang Add |
| DATA-104 | `5a9e437` | Hộp YouTube: với phụ đề tiếng Trung, cặp 简\|繁 thay chỗ nút Subtitles only (bấm đúp = tạo bài không nghĩa), không còn ở cạnh danh sách phụ đề |
| DATA-105 | `8d7e251` | Nhập YouTube từ extension: bảng luôn hiện (cả khi đang ở Vocabulary), bấm lại cùng video thì bảng hiện lại thay vì im lặng |
| DATA-106 | `93166a1` | Dọn dữ liệu cũ của bộ đếm Seen once (không dùng nữa) khỏi bộ nhớ trình duyệt |
| DATA-107 | `c698192` | Xóa toàn bộ code chỉ dành cho dữ liệu cũ: chuyển đổi tiến độ kiểu cũ, các lần dọn dẹp một lần khi mở app, khóa từ cũ, cài đặt giới hạn kiểu cũ |
| DATA-108 | `7c3d9b3` | Mỗi thẻ chỉ còn lưu một bộ tiến độ (bỏ 2 bộ Listen/Write không bao giờ dùng); xóa 2 hàm và 1 cài đặt không còn dùng |
| DATA-109 | `28f4268` | Dán vào Notes: dấu xuống dòng ngay sau dấu : thành dấu cách, từ và nghĩa không bị nhảy dòng |
| DATA-110 | `7f8863e` | Notes: dòng từ có nghĩa bị xuống dòng sau dấu : giờ hiện trên một dòng ở mọi nơi, cả Notes đã lưu |
| DATA-111 | `35526a5` | Thêm thẻ bài YouTube: bỏ logo YouTube, ô giờ gọn và thẳng hàng với ô câu |
| DATA-112 | `b19927a` | Rate trong list YouTube: lưu ngay lúc bấm, rate mới hơn luôn thắng khi đồng bộ, không mất khi có cập nhật |
| DATA-113 | `32b76fd` | Ô câu bài YouTube: logo YouTube trở lại, bắt đầu ngay chỗ con trỏ |
| DATA-114 | `921348b` | Notes tự xóa dòng trùng; bong bóng Typing thành dòng riêng, chữ gợi ý và chữ gõ cùng vị trí |
| DATA-115 | `c21bf8f` | Notes: cùng từ khác nghĩa gộp thành một mục, mỗi nghĩa một dòng; in đậm chữ đầu không làm mất dòng nghĩa |
| DATA-116 | `73db8dd` | Bấm lại 字 trên video đã có bài: nối thêm các câu còn thiếu, đủ rồi thì thôi |
| DATA-117 | `2971228` | Extension: ô chọn (30 minutes…) hiện đủ, chữ bên cạnh xuống dòng |
| DATA-118 | `006f7ec` | Extension: nhãn ngắn 'Open after a break', một dòng |
| DATA-119 | `62d6323` | Dọn code: tên file lưu bài ghi rõ ký tự ẩn trong regex; extension 1.6.111 bỏ hết comment; không đổi gì khi dùng |
| DATA-120 | `fd27dc2` | Mở app nhanh hơn (đo trên điện thoại giả lập: ~2,6 s → ~1,7 s): chỉ chờ tab khác khi nó còn mở, đọc bài và lịch sử ôn cùng lúc, bỏ dọn pinyin khi nghĩa không có dòng pinyin, YouTube và nét chữ tải song song |
| DATA-121 | `e6cbe91` | Mở từ bản lưu trên máy (`sw.js`), cả khi mất mạng: có bản mới mà chưa chạm gì trong 10 s đầu thì mở ngay bản mới, không thì lần mở sau |
| DATA-122 | `6e37743` | Nhanh hơn ở mọi chỗ: mở bài ~450 → ~300 ms, bắt đầu học Vocab ~720 → ~330 ms, gõ Search ~380 → ~150 ms; máu boss tính lúc rảnh; không đổi gì khi nhìn |
| DATA-123 | `0be1993` | Search gõ nhanh gấp ~2,5 lần (điện thoại giả lập: ~100–130 → ~40–55 ms mỗi phím, phím chậm nhất ~245 → ~110 ms): chỉ mục chữ dựng sẵn khi mở Search; kết quả không đổi |
| DATA-124 | `a350cad` | Mở bài lần đầu nhanh hơn (~390 → ~280 ms với bài trong Today/gần đây: làm sạch chữ thẻ trước lúc rảnh, bộ nhớ chữ đủ cho cả thư viện); Stats ~235–310 → ~185 ms (dùng chung bộ định dạng ngày); không đổi gì khi nhìn |
| DATA-125 | `4e1b064` | Xóa bài vào kho 90 ngày: 🗑 Recently deleted cuối Statistics, Restore hoặc xóa hẳn, đồng bộ qua cloud; Delete không hỏi, có Undo; sửa lỗi lưu bài ghi đè lại bài vừa xóa |
| DATA-126 | `451df60` | Kho bài đã xóa hiện thành bìa sách như thư mục: bấm bìa là khôi phục (rê chuột hiện Restore, điện thoại hiện sẵn), ✕ đỏ ở góc xóa hẳn, góc kia số ngày còn lại; tiêu đề đậm với thùng rác pixel và số bài |
| DATA-127 | `ef21995` | Xóa trong Quick, Clean up, xóa trùng, popup từ của bài khác và Nest được ghi nhớ là đã xóa, đồng bộ không mang thẻ về nữa |

Hàm chính: `newRow` (bản dịch vào notes khi tạo), `foldAnswer` + `keepsAnswer` (dòng thêm dưới câu khi sửa thẻ hoặc khi dán thì vào notes), `wordLike`, `belongsInVocab`, `isTranslationCard` (cho dòng `từ: nghĩa`), `autoSortLibrary`.

### BAR: Thanh công cụ khi học
| Mã | Commit | Là gì |
|---|---|---|
| BAR-1 | `961cf80` | Thanh trên đầy đủ (cờ, mode, số đếm, âm thanh, tốc độ); thanh đáy chỉ trên điện thoại (V1) |
| BAR-2 | `e981763` | Trong focus: thanh trên cố định ở mép trên, một ✕ chung |
| BAR-3 | `2a6b0d1` | Bản A: trên chỉ có số đếm và ✕; một thanh đáy cả trên máy tính (↶ ↷ 🔊 Show ✕ ✓ ⋯); ⋯ mở các công tắc khác; bỏ dấu giữ chỗ |
| BAR-4 | `1d418a1` | Bỏ nút ⋯; thanh trên luôn hiện đủ |
| BAR-5 | `2b33b9c` | Bỏ thanh A: không còn hàng nút đáy và nút 🔊 riêng trên máy tính; thanh trên cố định như BAR-2 |
| BAR-6 | `bb0fca5` | Podcast dùng đúng thanh trên chung: cờ, New/Due/Done, ✕ |
| BAR-7 | `acf2457` | Popup giới hạn mỗi ngày mở từ bộ đếm 🆕 ⏳ ✅ của mọi mode học (cả theater), ngay dưới bộ đếm; ô 🔥 chỉ hiện streak |
| BAR-8 | `f266b4e` | Hiệu ứng bộ đếm khi đổi giới hạn: một nhịp phồng nhẹ + vòng mờ, bỏ nảy đàn hồi và xoay; số lăn trong 1 giây |
| BAR-9 | `e9eb02a` | 🆕 ⏳ ✅ chỉ đếm thẻ/từ đến lượt học ngay lúc đó (trong giới hạn ngày), mọi mode, theater, Vocabulary; Again mặc định 30 phút |
| BAR-10 | `c2f970e` | Điện thoại: thanh Copy/Delete luôn thẳng giữa thanh đáy, cả khi xoay dọc/ngang |
| BAR-11 | `56126f7` | Nút phụ đề ở đầu thanh đáy; thanh đáy hiện cả trên máy tính khi học Speaking |
| BAR-12 | `818a820` | Bề rộng nút thanh đáy tính lại sau khi ẩn/hiện Show/Again/Good (hết tràn trên điện thoại); Again/Good nền đặc trong focus |
| BAR-13 | `705f2b6` | Speaking: nút Show thành ▶/⏸ sau khi hiện câu trả lời (phát lại cả lượt hỏi–đáp) |
| BAR-14 | `18e1b3f` | Speaking: Show lại thành ▶/⏸ sau khi hiện câu trả lời (bỏ xám) |
| BAR-15 | `1b8b150` | Giới hạn mỗi ngày: để trống = không giới hạn, 0 = 0 thẻ (không còn coi như nhau) |
| BAR-16 | `7d8b036` | Heart and bar replaced by one water tank in every mode: rising water with a wave, floating language flag that rocks and flutters, rolling count, splash on +1 |
| BAR-17 | `7c079f7` | Listen tank sits in the top bar in place of the language flag (that flag floats in it), in line with the buttons |
| BAR-18 | `7a854df` | Tank 120x40 in the top bar: flag at its usual 32x24 size on the float, count inside the tank |
| BAR-19 | `b74d1ba` | Count centred in the tank on the water, flag floating at the left (tank 128x40) |
| BAR-20 | `a07fcbc` | Tank 84x40: count small in the bottom right corner, beside the floating flag |
| BAR-21 | `6fc34ae` | Flag + thin water bar + count replaces the tank; takes the flag's place in focus/flashcard (grid, order, tap to leave focus) on computer and phone |
| BAR-22 | `e561c83` | Small 52x40 tank, full-size flag on the float, count on a round label at the top right corner; keeps BAR-21's placement fixes |
| BAR-23 | `0afacfb` | Count moved from the corner label to small white letters at the bottom of the tank |
| BAR-24 | `9b9c001` | Tank number drawn at 16px scaled down (no min-font blow-up, no tabular gaps), clear glass, ring on the glass, new card jumps to its own count, Done review red |
| BAR-25 | `2f70c99` | Cờ trong bể nghe căn giữa bể (trước lệch trái) |
| BAR-26 | `8928906` | Số đếm trong bể nghe lên 12px (trước 10px) |
| BAR-27 | `0650b1a` | Bộ đếm 🆕⏳✅ và số bể nghe: số vừa hiện (1,5 giây đầu) lấy giá trị ngay, không còn về 0 rồi đếm lên |
| BAR-28 | `45191d7` | Nút 🔁 Loop cạnh nút 🔊 ở mọi mode (Speaking, ☰ Full, Vocabulary), một công tắc chung cho cả app; tắt (mặc định) thì mọi âm thanh chỉ phát một lượt rồi dừng |
| BAR-29 | `e9b176e` | Nút 🔁 Loop chuyển sang bên trái, ngay sau lá cờ (theater: sau nút Interpreter/YouTube); bộ đếm vẫn căn giữa |
| BAR-30 | `3af77e5` | Nút 🔁 cạnh cờ cân với bên phải: rộng bằng nút 🔊, cách cờ bằng khoảng 🔊–1x; ở ☰ Full rộng bằng nút 🌐 |
| BAR-31 | `b8ad565` | Save/Reset/Delete ở hàng tên bài cao 36px (trước 34), cả Lessons và Vocabulary, thẳng tâm với lá cờ |
| BAR-32 | `86101d3` | Cờ (và bình nghe, giọng đọc, đọc chính tả) theo chữ trên thẻ khi chữ đó khác hệ chữ của cờ bài: câu tiếng Hàn trong task không còn hiện cờ Anh của bài mở trước |
| BAR-33 | `ea1c245` | Nhận ngôn ngữ theo phần lớn chữ trong câu (영원한 (eternal) là Hàn, I love 김치 là Anh, kana làm chữ Hán thành Nhật); thẻ, bình nghe, giọng đọc dùng chung một hàm; dòng video giữ cờ giọng |
| BAR-34 | `82652e7` | Số New/Due/Done chỉ lăn khi đổi ngay trước mắt (chấm, thêm, xoá); vào bài, quay lại, đổi mode, tải lại thì hiện ngay số thật, không đếm từ 0; bỏ bộ nhớ số cũ |
| BAR-35 | `805887a` | Bể nghe đầy thì nước dâng sát miệng và sóng sánh qua lại, không tràn (mọi mode); YouTube chấm hết mọi câu thì bể đầy sóng sánh |
| BAR-36 | `2f07dd8` | Bể đầy: thêm 3 ngôi sao vàng nháy lần lượt quanh miệng bể (vẫn sóng sánh, không tràn) |
| BAR-37 | `2abeb95` | Bể nước: nghe đủ vẫn hiện số (dừng ở n/n, vd 10/10) cho tới khi rate Good sang ⏳; Again thì vẫn là số; dữ liệu cũ tính theo Good khi đã Due |
| BAR-38 | `2abeb95` | Mặc định 🎧 Listening là 10 lần nghe (trước là 20); máy đang để 20 được chuyển sang 10 một lần |
| BAR-39 | `5c3a42a` | Bể nước: số hay ba vòng (và số vòng đã tô) chốt lúc thẻ hiện ra, lần học sau mới đổi; bỏ dấu passed của BAR-37 |
| BAR-40 | `0dff716` | Bể nước đầy: ba ngôi sao to hơn, vàng đậm, phát sáng. |
| BAR-41 | `1633c51` | Backspace trễ của bộ gõ tiếng Việt (e … e → ê) không còn thành Delete |
| BAR-42 | `74bfbe4` | Bể nước không còn chớp ra cờ thường khi xóa nhanh nhiều câu hay chuyển thẻ trong task |
| BAR-43 | `dd0f3c3` | Bảng hover thư mục: bám đúng thư mục khi cuộn; số liệu một dòng, số dòng đã chấm ở cuối |
| BAR-44 | `8da52b8` | Bảng hover thư mục: bỏ biểu tượng 👀 |
| BAR-45 | `f59f311` | Thanh bên: chủ đề (ô lớn cả hàng) gom thư mục; kéo thả hoặc menu để chuyển |
| BAR-46 | `003060c` | Chủ đề thành kệ sách kiểu Library: mỗi thư mục là một bìa sách màu chủ đề |
| BAR-47 | `c8c1223` | Import/tạo bài mới tự vào chủ đề lần trước; ô chọn chủ đề ở Add và hộp YouTube |
| BAR-48 | `99ae9ef` | Ô chọn chủ đề dùng menu kiểu With translation thay vì danh sách của trình duyệt |
| BAR-49 | `1f00712` | Ô chọn chủ đề mở thư viện kệ sách để chọn; chữ trên bìa không bị phóng to; bỏ nền xám khi trỏ sách |
| BAR-50 | `6350398` | Chủ đề: bìa ảnh phủ kín, nút ⋯, chọn nhiều, ô thả khi kéo, tự gợi ý; bài chưa có chủ đề lên trên |
| BAR-51 | `2e65304` | Chủ đề: đầu trang chủ đề mới, menu đẹp hơn, ô tên cạnh thư mục, giữ cuộn ngang, tên 3–4 dòng, hiệu ứng chuyển động |
| BAR-52 | `284fdd0` | Chủ đề: bỏ chữ thừa, kệ chỉ còn bìa, tên căn trái lại, nền chủ đề phủ cả thư mục, bỏ con tiên khi Open |
| BAR-53 | `3127e19` | Đầu chủ đề: số liệu gọn, hai dòng, không vỡ khi chữ bị phóng to |
| BAR-54 | `d01689d` | Chủ đề: nút ⋯ sang góc phải; chỉ còn chuyển động khi mở/đóng chủ đề |
| BAR-55 | `9b62c5e` | Đầu chủ đề: ‹ và tên cùng hàng, số liệu dàn hết bề ngang bên dưới |
| BAR-56 | `dc82a58` | Đầu chủ đề: chồng bìa nhỏ nằm trên hàng đầu, không đè dòng nào |
| BAR-57 | `dee2767` | Đầu chủ đề: chồng bìa to lại, cạnh hai hàng đầu |
| BAR-58 | `f7e6712` | Đầu chủ đề: đẩy chồng sách lên, không dính hàng số liệu |
| BAR-59 | `2f8a7f9` | Kệ chủ đề thành tủ sách gỗ: khung vân gỗ, bảng tên đồng, lòng tủ tối, ngăn dày |
| BAR-60 | `1db0835` | Bỏ tủ sách gỗ, kệ về kiểu khung trắng ván mỏng như trước |
| BAR-61 | `5b11cd3` | Chủ đề thành ô chồng sách xòe cỡ một thư mục, mỗi sách có thanh tiến độ |
| BAR-62 | `bdf5117` | Đầu chủ đề: bỏ nút ‹, chồng sách bên trái làm nút quay về |
| BAR-63 | `65ebab1` | Ô chủ đề: rê chuột/vuốt để lướt sách, bấm sách mở bài ngay, menu ⋯ có danh sách bài |
| BAR-64 | `5f3758c` | Ô chủ đề: sách xếp ngang, rê chuột vào quyển nào thì quyển đó nhô ra, bấm để mở |
| BAR-65 | `ded9791` | Chủ đề thành cuốn sách 3D; căn giữa 🆕⏳✅; bỏ nền nút sau chồng sách |
| BAR-66 | `754afa5` | Sách chủ đề: bìa ảnh full, ảnh tròn từng bài rê để đổi bìa, bấm để mở bài |
| BAR-67 | `6d84597` | Sách chủ đề: dây đánh dấu trang thay ảnh tròn để chọn bài |
| BAR-68 | `002ac48` | Ô bài thành sách bìa full như chủ đề; sách chủ đề dày hơn |
| BAR-69 | `a0d2f75` | Sách chủ đề: bìa là bài học gần nhất; bỏ dây đánh dấu và hiệu ứng xoay |
| BAR-70 | `ece73a3` | Sửa: nút ⋯ nằm đúng góc bìa sách và bấm được lại (cả sách chủ đề) |
| BAR-71 | `de2a45b` | Menu chủ đề chỉ còn Rename, Delete; tên trên sách không ngắt giữa chữ |
| BAR-72 | `8b259f9` | Vẽ lại sách liền khối; chủ đề có 2 sách phía sau; tên không ngắt giữa chữ |
| BAR-73 | `16a20ed` | Sách vẽ như thật: khối giấy liền bìa ở mép trên và phải (kiểu F) |
| BAR-74 | `684dc51` | Sách: bìa và khối giấy bo góc khớp nhau, viền mịn |
| BAR-75 | `7d07816` | Sách bài nhìn chính diện; chỉ sách chủ đề là 3D |
| BAR-76 | `2905e22` | Sách chủ đề mỏng lại 8px, giữ 2 sách phía sau |
| BAR-77 | `2a28627` | Sách chủ đề mỏng hơn, sách sau nghiêng ngẫu nhiên; bỏ nút ⋯ |
| BAR-78 | `5f62c20` | Sách chủ đề: đỉnh gáy nối liền với khối giấy |
| BAR-79 | `68de744` | Sách sau nghiêng nhẹ không đè; gáy khớp đường gập; tên co lại không bị ngắt |
| BAR-80 | `464a6af` | Sách sau đều nghiêng phải; đỉnh gáy sáng, đặc |
| BAR-81 | `b8ec995` | Sách kiểu Apple Books; sách chủ đề giữ khối giấy 3D, 2 sách sau xòe phải |
| BAR-82 | `7ffe6a8` | Sách chủ đề: đỉnh gáy cong tròn, khối giấy trên và phải (gáy kiểu B) |
| BAR-83 | `1693efb` | Sách sau trở lại nghiêng nhẹ sang phải như trước |
| BAR-84 | `a3f26f3` | Sách chủ đề 3D thật (R3), nếp gấp liền, 2 sách sau xếp cùng hướng |
| BAR-85 | `d7f8b26` | Sách chủ đề khớp mẫu R3: gáy dày hơn, góc xoay và màu gáy như mẫu |
| BAR-86 | `050fe32` | Sách chủ đề đúng như mẫu B; sách sau nghiêng nhẹ sang phải như trước |
| BAR-87 | `695692c` | Sách chủ đề: bìa Apple Books chồng lên 2 bìa, bỏ khối giấy và đỉnh gáy |
| BAR-88 | `afe7144` | Sách chủ đề thành chồng 3 cuốn nằm, nhìn từ trên, tên in trên bìa |
| BAR-89 | `de7ec7c` | Chồng sách: gáy dùng ảnh bìa, kín khe, liền màu với bìa |
| BAR-90 | `0c816cc` | Chồng sách kiểu bìa mềm như ảnh: không bóng, mép giấy trắng trơn |
| BAR-91 | `cae543b` | Chồng sách gọn: bìa một màu, mép trơn, rãnh gập rõ |
| BAR-92 | `8c09808` | Bỏ BAR-91, giữ BAR-90, chỉ cho viền mép giấy cùng màu bìa |
| BAR-93 | `3c43b33` | Chồng sách: viền mượt, không răng cưa, viền mép giấy 2px liền |
| BAR-94 | `a04939a` | Cờ bookmark: bỏ dải đậm ngang ở đầu |
| BAR-95 | `d65d936` | Chồng sách: gáy dày đều mọi chỗ, không lồi bậc ở đầu |
| BAR-96 | `75fdfe2` | Sách: bỏ viền xanh khi chọn; mở/đóng chủ đề không còn trượt, hiện dần |
| BAR-97 | `2531242` | Chồng sách dày hơn, gáy là ảnh bìa gập qua, mép giấy trắng trơn |
| BAR-98 | `40a2edf` | Chủ đề: tên và thanh ra dưới chồng sách, ô gọn, nếp gập mềm kiểu Apple Books |
| BAR-99 | `473414e` | Chồng sách: nếp gập nhẹ, bình thường |
| BAR-100 | `caf3cd7` | Chồng sách thêm 1 cuốn mỗi bài, tối đa 4 cuốn |
| BAR-101 | `697ed71` | Chồng sách: sách mỏng hơn, tối đa 5 cuốn |
| BAR-102 | `50f7507` | Thanh bên: lưới có chủ đề nằm trong một khung nền chung bo góc |
| BAR-103 | `b3ebc5b` | Bỏ mọi hiệu ứng động thêm trong đợt sửa chủ đề hôm nay (bìa nảy, kệ nhấc lên và nghiêng, quạt bìa xoè, menu và ô màu mờ dần) |
| BAR-104 | `b44c285` | Chủ đề thành tủ sách gỗ 2 cột, mỗi ngăn một chủ đề: bài mới nhất quay bìa ra, các bài khác nằm hoặc đứng, tên khắc vào mép gỗ |
| BAR-105 | `3ef5502` | Tủ sách cách các ô phía trên 20px, bằng khoảng cách sẵn có giữa thẻ Hôm nay và sách |
| BAR-106 | `9400dee` | Đầu chủ đề: 3 bìa xếp ngang, quyển gần nhất đứng đầu; trong tủ một quyển quay bìa, còn lại đứng thẳng hết, đủ chỗ bao nhiêu xếp bấy nhiêu |
| BAR-107 | `4f64831` | Tủ sách cách khung phía trên 12px, bằng khoảng cách giữa các khung khác trên thanh bên |
| BAR-108 | `508be41` | Đầu chủ đề: 3 bìa nhỏ hơn xếp vòng cung nhẹ, lệch rõ từng quyển, quyển gần nhất ở đầu |
| BAR-109 | `de87d14` | Sách bài to ra, cách nhau đều 12px; 3 bìa đầu chủ đề xoè gọn hơn; tên chủ đề không bị ngắt giữa chữ |
| BAR-110 | `58591b2` | Chủ đề quay về thư mục đơn giản cỡ bằng sách bài: tai thư mục dốc như thật, một hàng bìa xếp ngang (bài gần nhất ở trước), nắp trước có tên và số bài |
| BAR-111 | `362e014` | Thư mục chủ đề: thêm thanh tiến độ dưới tên và số +N cho bài chưa hiện; thanh trạng thái trên sách bài nằm giữa |
| BAR-112 | `a41aecc` | Số +N gắn vào góc trên phải của quyển sách trước nhất |
| BAR-113 | `40743d3` | Thư mục chủ đề hiện 5 bìa, số + khi hơn 5 bài; dọn CSS và hằng số không còn dùng |
| BAR-114 | `98d5822` | Thư mục: bìa xếp trái sang phải, quyển gần nhất ở trước bên trái, chỉ còn một số tổng bài; 3 bìa đầu chủ đề xoè gọn hơn |
| BAR-115 | `a35e46b` | Số tổng bài quay lại số tròn cam, đặt cân trên góc thư mục, không chạm sách |
| BAR-116 | `d293213` | Chủ đề 5 bài trở xuống không hiện số tổng bài |
| BAR-117 | `7e31662` | Đầu chủ đề: bìa cách tên 16px, cách mép 12px; tên và thanh trên sách bài cách đáy 12px |
| BAR-118 | `1e4bd83` | Chủ đề mở: khung cách khung trên 12px, mở/đóng không nhảy lên đầu, 1 bìa đứng thẳng, bìa luôn cách tên 16px |
| BAR-119 | `2878730` | README: luật chủ đề ghi số bài chỉ hiện khi hơn 5 bài |
| BAR-120 | `6fccd38` | Kệ chọn chủ đề gọn một dòng, menu 320px chỉ dựng khi mở; thanh chọn bỏ dòng hướng dẫn, Done đổi thành Cancel |
| BAR-121 | `dfcc6a3` | Bài vừa tạo hiện ngay ở thanh bên (mở đúng chủ đề); ô đặt tên dùng thư mục nhỏ; mũi tên ▾ căn giữa, cách chữ 8px |
| BAR-122 | `a96f38a` | Kéo bài lên thư mục: nắp mở ra, sách nhô lên, bỏ viền đứt |
| BAR-123 | `2303a7c` | Hộp YouTube: video đã có vẫn chọn được chủ đề, báo đã có trong bài nào, kệ hiện tại ghi Now here, chọn chủ đề khác thì chuyển bài sang |
| BAR-124 | `c8ca489` | Kệ chọn chủ đề: No topic và New topic nằm cạnh nhau ở dòng đầu |
| BAR-125 | `c12f9cb` | Kệ chọn chủ đề: bỏ nhãn Now here và dấu tích, chỉ giữ viền xanh |
| BAR-126 | `529d56c` | Kệ chọn chủ đề YouTube: kệ đang chứa bài của video có viền đỏ |
| BAR-127 | `83eb9bf` | Hộp YouTube viền đỏ khi video đã có; kệ chứa bài chỉ một viền đỏ, không lộ 2 viền |
| BAR-128 | `178ff32` | Ô đặt tên chủ đề: bỏ gạch ngang thừa (trùng class trang Tasks), lề đều 12px, chữ 16px |
| BAR-129 | `c77a9c3` | Kệ chọn chủ đề: ô thường, bỏ thanh gỗ nâu bên dưới |
| BAR-130 | `290e5f8` | Thư viện sách: kệ thường, bỏ thanh gỗ nâu bên dưới |
| BAR-131 | `b6f27bf` | Kéo thả: ô thả chuyển xuống thanh đáy (✕ huỷ, New topic, Take out), không che sách |
| BAR-132 | `aaf1469` | Thanh thả: chữ không sát viền, đệm đều 12px (＋ New, Take out) |
| BAR-133 | `fcf4e27` | Thanh thả: bỏ ô ✕ (thả chỗ khác là huỷ); ＋ New topic, dấu + cân giữa |
| BAR-134 | `6528a89` | Thanh thả: ＋ New topic và Take out rộng bằng nhau, xếp chồng |
| BAR-135 | `b403aaf` | Thanh thả: một hàng, New topic và Take out rộng bằng nhau, bỏ dấu + |
| BAR-136 | `b9a7390` | Thanh thả: 2 ô đứt nằm trên thanh công cụ, thanh công cụ giữ nguyên |
| BAR-137 | `4c8c5b2` | Thư mục chủ đề: rê chuột sách nhô lên, bấm sách mở thẳng bài, bấm bìa trước mở thư mục |
| BAR-138 | `fb1be8e` | Thư mục: rê chuột sách bung hình cánh cung, quyển đang trỏ nhô cao hơn |
| BAR-139 | `ec1a648` | Thư mục: chỉ quyển đang trỏ nhô lên, các quyển khác đứng yên |
| BAR-140 | `195f831` | Thư mục: chỉ khi trỏ vào sách thì sách xoè nhẹ, quyển đang trỏ nhô lên |
| BAR-141 | `88f4335` | Thư mục: chỉ trỏ đúng quyển sách mới xoè; hết nháy qua lại ở mép hai quyển |
| BAR-142 | `32eccda` | Menu bài: New topic, Take out, Select several thành 3 icon cạnh nhau trên đầu |
| BAR-143 | `02d5399` | Menu bài: icon Select several là một ô tick đơn giản |
| BAR-144 | `4a1c307` | Bấm sách trong thư mục: cửa sổ hẹp thì đóng sidebar để học; sách không còn xoè lại sau khi bấm |
| BAR-145 | `e7cc016` | Thanh dưới: sau Show là icon loa (⏸ khi đang phát), đổi ngay khi lật; thêm phím S phát/dừng ở mọi mode |
| BAR-146 | `6fea37f` | Thanh dưới: trả lại icon ▶/⏸ cũ sau Show |

Hàm chính: `updateTouchBar`, `sizeTouchBar`, `#tbSound`, `#tbMore`, `tools-open`.

### TODAY: Today và task
| Mã | Commit | Là gì |
|---|---|---|
| TODAY-1 | `961cf80` | Task mỗi bài, khoá, tiên bay tới ô tick (V1) |
| TODAY-2 | `83c560f` | Từ trong task học bằng Podcast |
| TODAY-3 | `e981763` | Trong focus: không khung, không thanh tên task |
| TODAY-4 | `f42c79a` | Từ trong task: ngẫu nhiên flashcard hoặc Podcast |
| TODAY-5 | `326581f` | Task theo đúng mode thường: câu video mở theater, không còn thẻ Listening |
| TODAY-6 | `bfcec26` | Bỏ luật thẻ chờ từ: thẻ câu và từ học độc lập (bỏ màn Words first, vuốt ⏳ Waiting) |
| TODAY-7 | `dcdd678` | Điện thoại: tranh nền thẻ Today neo ở trên, mây không còn đè lên hàng cờ và chữ |
| TODAY-8 | `529db14` | Thông báo 🔥 streak chỉ hiện một lần mỗi ngày (undo rồi chấm lại không hiện nữa) |
| TODAY-9 | `35070ac` | Cải cách: một nút ▶ Start học cả ngày (nối các bài theo kế hoạch), chọn 10/20/30 phút hoặc All; cờ kèm số thẻ; dải 30 ngày thay lịch; bỏ preset Balanced, danh sách task, task tự thêm, ổ khóa và lịch |
| TODAY-10 | `4e4c8f8` | Sửa lỗi Start: sang bài kế đúng (mở lại bài mới), bài có thẻ Again chờ thì bỏ qua và mở lại khi tới giờ, báo Done for now thay vì Today is done, ✕ dừng lượt học |
| TODAY-11 | `3a2502a` | Start với bài video: hết giờ thì dừng ngay sau thẻ đang chấm trong theater (không đợi hết video) |
| TODAY-12 | `f342b2a` | Today v2: vòng tròn quay lại (thẻ còn lại, phút, cung tiến độ) với Start ngay dưới; ô NEW / TO REVIEW; Up next (thứ tự Start, bấm bài nào bắt đầu từ bài đó); 30 ngày, 7 ngày tới, chuỗi ngày, thẻ tháng này, % nhớ; ô sidebar có vòng nhỏ, cờ, Up next, lúc xong báo thẻ ngày mai |
| TODAY-13 | `cd78bd9` | Sidebar Today: bỏ "cards today · N min", số NEW / TO REVIEW kiểu pixel, nút bài tiếp theo chỉ ghi tên bài; trang Today bỏ tiêu đề Up next |
| TODAY-14 | `7aef152` | Thẻ Today: ngày cách ô to review 12px như các hàng khác; sidebar: số (148) căn giữa theo chiều dọc với nhãn TO REVIEW |
| TODAY-15 | `3449e4f` | Bỏ ô NEW/TO REVIEW (trùng vòng), bỏ ~phút ở vòng và ở danh sách; dòng Up next và nút ▶ (cả sidebar) tô màu theo phía: Lessons xanh dương, Vocabulary xanh lá; hover không còn chuyển trắng |
| TODAY-16 | `cc79fc5` | Up next: mỗi dòng ghi N cards (xanh dương) / M words (xanh lá); nền và ▶ xanh dương, xanh lá, hoặc nửa-nửa khi có cả hai (bài học xen kẽ thẻ và từ) |
| TODAY-17 | `a813837` | Dọn CSS thừa của dòng tiến độ đã bỏ khỏi hero |
| TODAY-18 | `cac55d3` | Dọn hàm thừa còn sót từ phần xem trước thẻ sau trong task |
| TODAY-19 | `72e4380` | Thông báo streak: bỏ lớp làm mờ nền; lửa vẽ bằng CSS nhiều lưỡi lập loè, có tia lửa (thay emoji 🔥) |
| TODAY-20 | `3c4c272` | Lửa streak về lại 🔥 hoạt hình, chuyển động sống động hơn (nhảy múa, quầng sáng phập phồng, tia lửa) |
| TODAY-21 | `b06b410` | Task Today ở Speaking dùng chung bể nghe, nút âm thanh và búa chấm với bài thường |
| TODAY-22 | `0650b1a` | Bỏ 10/20/30 min/All: app tự giao lượng mỗi ngày (mọi Due tối đa 150, New = 20 trừ 1 cho mỗi 5 Due, 100 Due trở lên thì 0 New), nút ＋10 more khi xong ngày; Up next đếm theo kế hoạch |
| TODAY-23 | `6dfac33` | Câu hỏi của ngày (Question generator) dưới ngày tháng: ~300 câu hỏi trò chuyện, đổi theo ngày, hỏi bằng ngôn ngữ cờ đang bật (cờ bấm để đổi), 🔊 nghe, 🎲 câu khác, bấm câu để xem nghĩa tiếng Việt
| TODAY-24 | `1b9e4e2` | Câu hỏi của ngày luôn đúng ngôn ngữ của cờ: đang dịch hiện …, dịch lỗi thì chuyển cờ 🇬🇧 và câu tiếng Anh |
| TODAY-25 | `e649f30` | Sửa Up next và thống kê bị trống (lỗi 💣 khi tự hủy đang tắt); Up next trống có nút ＋ Add cards |
| TODAY-26 | `452b9c6` | Start và ▶ ở sidebar học trộn mọi bài còn lại trong một lượt (rải đều các bài, thẻ video vẫn vào theater của bài đó); ▶ từng bài ở Up next chỉ học bài đó |
| TODAY-27 | `55e91c4` | Sửa theater trong task (Start/bài lẻ) mở ra mà không học được gì (bấm không hiện, không có tiếng): theater học đúng các câu task giao, không bị giới hạn thẻ mới cắt mất |
| TODAY-28 | `db731e4` | Ô Today ở sidebar ghi "N lessons mixed" thay cho tên một bài (còn một bài thì vẫn ghi tên bài), ▶ tô màu theo thẻ/từ trong lượt trộn |
| TODAY-29 | `6ca22ea` | Ô Today ở sidebar: chân ô là nút ▶ Start nhỏ giống nút Start lớn, bỏ tên bài/số bài |
| TODAY-30 | `383c0f1` | Ô Today ở sidebar: nút ▶ tròn gọn nằm cùng hàng với vòng số và cờ, bỏ thanh Start riêng |
| TODAY-31 | `b9afa8d` | Bài chỉ có từ (bài của Vocabulary, như trang lưu từ web) chỉ góp từ vào Today và task, không còn đem câu của nó ra học như thẻ Lessons |
| TODAY-32 | `a99d9cf` | Mục tiêu ngày "Cards a day" trong ⚙️ (30/50/100/150/200, mặc định 50): ôn trước, thiếu thì bù thẻ mới chia đều các bài, Start xáo trộn mọi bài; đủ số thẻ là xong ngày, thẻ Again không giữ task lại |
| TODAY-33 | `4d1a1e7` | Today: dòng chọn kiểu học (🗣️ Speaking, 📺 YouTube, 🔤 Vocabulary) bật/tắt như cờ, có số; mỗi bài trong Up next có cờ ngôn ngữ và hai nút “N cards” / “N words” bấm để học riêng thẻ hoặc riêng từ |
| TODAY-34 | `100f28e` | Start học lần lượt từng bài (hết bài A mới sang bài B, trong bài vẫn xen thẻ và từ), không trộn các bài nữa; tổng số không đổi. Dòng kiểu học chỉ còn biểu tượng + số |
| TODAY-35 | `bf44271` | Task: chuyển sang theater, Speaking hay Vocabulary đều tự phát; bước tính lại dòng của bài ngay sau khi mở không còn tắt âm thanh và dừng video vừa bắt đầu; từ quay lại được đọc lại |
| TODAY-36 | `c2a5de2` | Up next: bài không có ảnh YouTube hiện chữ đầu bài cỡ lớn phủ kín ô ảnh như bìa ở sidebar |
| TODAY-37 | `02169f9` | Task: xáo lại sau mỗi thẻ nhớ 10 thẻ vừa học, thẻ cùng một từ hay một câu không còn hiện sát nhau |
| TODAY-38 | `31c3716` | Số thẻ còn lại của mỗi bài không còn tính lại cho cả thư viện mỗi lần chuyển bài; dòng "Tomorrow" ở ô Today chỉ tính khi hiện |
| TODAY-39 | `b68be8c` | Task Today cũng giới hạn mỗi từ tối đa 3 thẻ một ngày, rải xa nhau ở chỗ ngẫu nhiên, và số New/Due đếm theo giới hạn đó |
| TODAY-40 | `7bab499` | Task chuyển mode (Speaking ↔ thẻ từ) mà tiếng bị nuốt thì tự đọc lại sau 0.6/1.2/2.4 s nếu thẻ chưa phát tiếng |
| TODAY-41 | `3e14e52` | Đọc lại thẻ Speaking trong task: không cắt ngang khi bong bóng đầu còn đang gõ, chỉ phát lại khi đã dừng hẳn hoặc vẫn im sau 2.4 s |
| TODAY-42 | `c0a4eb2` | Bài video: thẻ từ (học bên Vocabulary) không còn bị đếm vào Lessons ở màn kết thúc, số đếm, thư mục bài và Today; hết cảnh "Daily limit reached" mà bấm Study N more vẫn không học được |
| TODAY-43 | `68e1bf4` | Today học trộn: thẻ tiếp theo không bao giờ là cùng từ/câu vừa học nếu còn thẻ khác (trước đây một từ nhiều thẻ như caveat hiện liền nhau) |
| TODAY-44 | `5a0813e` | ⚙️ Cards a day: tên và các mức nằm một hàng, bỏ mức 150 (còn 30, 50, 100, 200). |
| TODAY-45 | `bcd70b4` | ⚙️ Cards a day: bỏ chữ, chỉ 🎯 và 5 mức 30 · 50 · 100 · 150 · 200 trên một hàng. |
| TODAY-46 | `5d6e6a7` | Chip ngôn ngữ/chế độ đang chọn trên Today: nền theo theme, hết chữ sáng trên nền kem ở chế độ tối |
| TODAY-47 | `d857a4a` | Today trên điện thoại hẹp: vòng CARDS luôn tròn, nút Start xuống dưới khi không đủ chỗ |
| TODAY-48 | `6819bd4` | Từ vựng trước: Today học hết từ trong ngày rồi mới tới thẻ; số từ Web break; link #break học N từ rồi quay lại; học riêng phần từ không còn đánh dấu xong cả bài |
| TODAY-49 | `944b879` | Extension: Web break, trang giải trí chuyển sang app học từ rồi tự quay lại; sau đó mở tự do 30 phút |
| TODAY-50 | `2b6670d` | Extension: tab mới có ô tìm kiếm và 1 từ đến hạn; Again/Good gửi về app |
| TODAY-51 | `01e33de` | Icon count: số từ còn lại hôm nay hiện trên biểu tượng app (màn hình chính, dock) |
| TODAY-52 | `bb72a01` | Tab mới: trang hiện dần, mặt sau thả xuống khi Show, chấm xong thẻ trượt trái/phải rồi thẻ mới hiện lên (extension 1.6.102) |
| TODAY-53 | `0bfd9ab` | Tab mới học theo từng bài (đầu thẻ ghi tên bài và số từ còn lại), từ đang hiện không nhảy nữa, Return để lật như Space (extension 1.6.103) |
| TODAY-54 | `61f76ab` | Extension không thay tab mới nữa (bỏ thẻ từ và phần đồng bộ điểm), Web break vẫn giữ (extension 1.6.104) |
| TODAY-55 | `0797ef1` | Từ của bài khóa thẻ và video của bài: mở khi bài còn từ phải học hôm nay thì học từ của chính bài đó trước, xong tự vào thẻ/video |
| TODAY-56 | `5c91649` | Boss mỗi ngày: quái pixel, máu = kế hoạch hôm nay, mỗi thẻ/từ học xong là một đòn; hiện ở Today và trong thanh đếm khi học |
| TODAY-57 | `e07e193` | Màn chơi: trong thư mục mỗi bài là một màn, khóa tới khi bài trước thuộc 80% từ; kiểm tra 10 từ ngay trên màn học từ bình thường, được 1–3 sao |
| TODAY-58 | `d5bb2ac` | Rương: hạ boss thì được sticker boss; mỗi 7 ngày liên tiếp được 1 khiên (tối đa 2), lỡ một ngày thì khiên giữ chuỗi |
| TODAY-59 | `0c39135` | Link tải extension và kiểm tra bản mới chuyển sang GitHub Pages vì máy chủ raw của GitHub báo 503 (extension 1.6.105) |
| TODAY-60 | `08b5d0f` | Boss nấp ở mép phải màn học, to hơn, không nằm trong thanh đếm nữa |
| TODAY-61 | `8a3aed7` | Khóa app: mở app (hoặc quay lại sau 1 tiếng) là vào học từ ngay, từng bài một, đủ số Web break mới mở được trang khác |
| TODAY-62 | `d3e6fd4` | Boss đi lang thang ngẫu nhiên khắp app (cả theater), bấm xuyên qua được |
| TODAY-63 | `ec7c79e` | Boss nằm yên ở mép phải, không đi lại, không rung; trang Today chỉ có ô boss riêng |
| TODAY-64 | `e41c7a2` | Boss nằm trong bong bóng kéo thả được như trứng, viền đỏ, số máu; bấm vào mở Today |
| TODAY-65 | `98eb14d` | Mở app hiện màn khóa với nút 🔓 Unlock; bấm là vào học và thẻ đầu phát tiếng ngay |
| TODAY-66 | `254e1fe` | Khóa mới: xích pixel bắt chéo trên giao diện app, ổ khóa pixel ở giữa; bấm vào khóa là xích rơi, vào học |
| TODAY-67 | `b09ca99` | Ổ khóa chỉ phóng to khi rê chuột thật (không kẹt trên điện thoại) |
| TODAY-68 | `9ab6e16` | Ổ khóa: xích liền, mở một chuyển động liền mạch, bỏ dòng chữ phụ; ▶/⏸ thanh dưới cùng cỡ |
| TODAY-69 | `6d90aff` | Ổ khóa mở thật: khóa bật lên và xoay ra, rồi xích và khóa mờ dần |
| TODAY-70 | `c2c8434` | Bỏ công tắc Icon count, số trên icon luôn hiện (pc/mobile) |
| TODAY-71 | `e1d4094` | Khóa xích hiện ở lúc rảnh đầu tiên mỗi khi tới hạn (hôm nay còn từ, 1 giờ từ lần mở khóa hoặc lần học từ gần nhất), không chỉ lúc mở app |
| TODAY-72 | `9023ca2` | Ổ khóa xích bỏ thẻ chữ, chỉ còn số đỏ nhỏ ở góc; thanh và thông báo khóa chỉ còn biểu tượng và số (🔒 · 🔤 3, 🔓 ✓ 3), bỏ chữ "first" |
| TODAY-73 | `3115f14` | Số đỏ của ổ khóa xích nằm đúng góc trên bên phải của ổ khóa (tâm số ở góc), rộng cố định theo số chữ số nên 3, 10, 128 đều cân |
| TODAY-74 | `2c43ee6` | Số đỏ của ổ khóa xích nằm hẳn trong ổ khóa, sát góc trên bên phải |
| TODAY-75 | `0171bf3` | Ổ khóa xích: số nằm giữa thân vàng thay lỗ khóa, chữ số pixel tối cùng kiểu ổ khóa, nhỏ dần khi số dài ra |
| TODAY-76 | `a22d1b9` | Nhắc học bằng thông báo đẩy: 🔔 Reminders trong Settings (chọn giờ), workflow mỗi 30 phút gửi Time to study / streak / Almost there |
| TODAY-77 | `f26694e` | Thêm nhắc: từ chờ mở khóa (12:00), bài học dở (17:00), bài tiếp theo theo tên (giờ đã chọn) |
| TODAY-78 | `b406a00` | Nhắc ngay khi có việc mới, việc còn đó nhắc lại sau 3 giờ; con boss nói lời nhắc bằng bong bóng chat |
| TODAY-79 | `adec302` | Quick review: nút Start chia đôi ▶ \| ☰ (chỉ icon); ☰ mở danh sách thẻ và từ đến hạn, chạm xem mặt sau, chấm ✗/✓ ngay tại dòng |
| TODAY-80 | `2e425d2` | Ổ khóa có nút ☰: lướt danh sách từ không tính điểm (✓ bỏ khỏi list, ✗ xuống cuối), ✓ hết thì mở khóa; số trên khóa không quá số từ đang chờ |
| TODAY-81 | `a1dab67` | Tile sidebar: ▶ \| ☰ thành một viên chia đôi, không che số; icon vẽ bằng hình nên nằm đúng tâm |
| TODAY-82 | `17b4a14` | Quick review thành chế độ học dạng bảng 2 cột: tab All/Cards/Words, 👁 hiện hết, 🔊, phím tắt; nút ▶ ☰ ở sidebar xếp dọc, không nền chung |
| TODAY-83 | `118e395` | Quick review thành trang riêng toàn màn hình như một mode, có thanh tiến độ; ✗ đưa hàng xuống cuối để gặp lại |
| TODAY-84 | `615ea42` | Bỏ Quick review cũ và ổ khóa ép học; thay bằng ⚡ Quick: từng thẻ một, từ trước câu sau, chạm hiện nghĩa, ✗/✓ hoặc vuốt, mỗi lượt 10 thẻ |
| TODAY-85 | `24566db` | ⚡ Quick thành flashcard lật 3D thật, xấp bài, trộn 4 kiểu (Word, Reverse, Listen, Fill in), dấu ✓/✗ khi vuốt, combo 🔥, đọc khi lật có nút tắt tiếng |
| TODAY-86 | `81bca77` | ⚡ Quick lướt nhanh: một mạch không ngắt lượt, hất nhẹ cũng tính, vuốt lên để lật, hiệu ứng nhanh hơn, bấm liên tục không phải chờ |
| TODAY-87 | `22d8d59` | ⚡ Quick theo từng bài, từng mode (nút ⚡ trong bài và trên từng dòng Up next, Today chỉ lấy bài trong kế hoạch); Delete xóa thẻ, Z hoàn tác; Space lật rồi đọc lại; bỏ nhãn trên thẻ; Today đưa bài đang chặn level sau lên đầu kèm chip 🔒 |
| TODAY-88 | `a09e80c` | ⚡ Quick trở lại là Vocabulary trên giao diện flashcard: chỉ một dạng (từ → nghĩa), dùng đúng phím của Vocabulary, chấm khi chưa lật thì lật trước |
| TODAY-89 | `4deb829` | ⚡ Quick đủ phím của Vocabulary: E sửa ngay trên thẻ (cả bài không mở), ⌘C chép, ⌘Z hoàn tác lần chấm/xóa, ⌘⇧Z làm lại, [ ] chỉnh tốc độ |
| TODAY-90 | `6ce806d` | ⚡ Quick nút kiểu Quizlet: ✏️ và 🔊 ở góc thẻ, ↩ hoàn tác, 🔀 trộn, 🗑, 🔈 trên thanh; dưới chỉ còn ✗ ✓ |
| TODAY-91 | `d93b777` | ⚡ Quick: ✗ để lần mở sau xem lại (lên đầu tới khi ✓), cuối có ôn ✗ ngay / học lại từ đầu, nút A→B / B→A, ô sửa vừa chữ, bỏ dòng hướng dẫn, căn lại khoảng cách |
| TODAY-92 | `da473d3` | ⚡ Quick: đổi icon hoàn tác sang mũi tên vòng tròn cho cân |
| TODAY-93 | `429659e` | Today làm lại thành bản đồ level: thẻ lớn là bài gần mở level sau nhất với ▶ Continue (học hết từ còn thiếu, không giới hạn 30/50), mỗi chủ đề có bài khóa là một con đường ✓ / đang học / 🔒, 🎉 khi qua level; ô thanh bên theo cùng; ⚡ Quick đi từng bài, 🔀 chỉ trộn trong bài |
| TODAY-94 | `dfa4c6c` | Bản đồ level dùng bìa sách theo màu chủ đề thay cho vòng tròn: ✓ ruy băng khi qua, viền + số + thanh khi đang học, xám 🔒 khi khóa |
| TODAY-95 | `7b60844` | Tên bài dài không kéo dài ô thanh bên và thẻ Today nữa: tối đa 2 dòng, bài sau 1 dòng, ô ghi 🔒 n left |
| TODAY-96 | `a210ca6` | ⚡ Quick: sửa ngay trên mặt đang xem, không lật; không tự chọn ô nào |
| TODAY-97 | `840b58a` | ⚡ Quick: công tắc A \| B thay A→B, tên bài gắn liền trên thẻ thành một khối cân giữa, điện thoại có thanh tiến độ mảnh dưới hàng nút |
| TODAY-98 | `300a72b` | ⚡ Quick: nút ⇄ đổi mặt trước (sáng xanh khi hiện nghĩa) thay chữ A/B, từ–nghĩa–câu cách đều, thanh trên vừa điện thoại hẹp |
| TODAY-99 | `b2ee1db` | Bản đồ: mỗi chủ đề có nút ⚡ Quick học nhanh từ của level đang mở |
| TODAY-100 | `a7abac8` | ⚡ Quick song song mọi nút ▶: thẻ Today, ô bên trái, trong focus cả hai bên, và khi học chung nhiều bài |
| TODAY-101 | `7108e22` | ⚡ chọn từ bên ngoài, cạnh mọi ▶ (bỏ khỏi focus, thêm ở trang Words, Quick check thành 🎲), nút tốc độ gọn để hàng focus một dòng trên điện thoại |
| TODAY-102 | `bcc229e` | Today: bìa sách ở thẻ lớn và ô trái, cặp nút ▶/⚡ bằng nhau, bấm sách trên bản đồ cho chọn ▶ hay ⚡, sách khóa không học được, bỏ nền khi rê chuột |
| TODAY-103 | `9eb35c3` | Bài khóa không học được ở đâu cả, rê chuột lên sách (bản đồ, thư mục) hiện ▶ và ⚡, ô trái chỉ còn sách, tên và ▶ n / ⚡ n |
| TODAY-104 | `343505b` | Nút ▶ ⚡ trên sách tô màu đặc viền trắng (▶ ở thanh bên hết trắng tinh), số trên nút bỏ khung xám |
| TODAY-105 | `611f179` | ⚙️ có 🔤 ⚡ Quick / ▶ Focus: chọn Quick thì mọi nút học vocab mở Quick |
| TODAY-106 | `b09fce9` | Chọn ⚡ Quick hay ▶ Focus trong ⚙️ thì mỗi chỗ chỉ còn đúng 1 nút theo kiểu đó, bỏ dòng All due |
| TODAY-107 | `8bcb947` | Thẻ lớn thành hàng sách cần học (mỗi chủ đề một cuốn), bỏ nút Continue/Quick to |
| TODAY-108 | `92ef745` | Nút ▶/⚡/★ trên sách vẽ lại: đĩa trắng, icon vẽ to có màu |
| TODAY-109 | `fe0fa64` | Ô thanh bên cùng hàng sách như thẻ lớn, chữ rút gọn; các khu trang Vocab cách đều 20px |
| TODAY-110 | `d7f155f` | Vocab: Quick only, every word, no New/Due/Done; Weak words, Quick check, Build a session gone; extension Web break gone |
| TODAY-111 | `5c8ee0d` | A lesson's words open as a word book (book banner, Quick, Delete; no link box) |
| TODAY-112 | `1fddacf` | Word book banner balanced: Quick and Delete on the right, centred on a phone |
| TODAY-113 | `78b92db` | Vocabulary's study buttons read ▶ Study again; one ▶ on its books and levels |
| TODAY-114 | `f600025` | Language banner: name and a ring of words Done; steps and description gone |
| TODAY-115 | `dd35ff7` | Word book: the cover goes back to Vocab, no ‹ Vocab button |
| TODAY-116 | `358a290` | Book cover keeps its colours, no pills on the shelf banner, language banner spread out |
| TODAY-117 | `00337ad` | Word book: round words ring replaces the long Study button |
| TODAY-118 | `83be9b0` | No From the web section or ‹ language button; language banner even and as tall as its ring; long counts fit the ring |
| TODAY-119 | `4455490` | Cleanup: dead CSS of removed Today/task/word-pad/mode-switch parts taken out (about 23 KB), nothing on screen changes |
| TODAY-120 | `374da2b` | Level cleared card renamed Level up |
| TODAY-121 | `b361333` | Levels need all of a lesson's own words; collected words go to a later round with a green/blue/red ⚡ |
| TODAY-122 | `7b4d46f` | Levels never lock another lesson; lock marks, toasts and gates removed |
| TODAY-123 | `89ceb1f` | Task book lists every book held back by its words; rounds shared by ⚡, ring and Quick |
| TODAY-124 | `7014f40` | Level quiz, stars, ✓ ribbon and the 🎯 day-goal picker removed |
| TODAY-125 | `766f87d` | ⚡ centred and larger on small covers; rounds blue, green, red |
| TODAY-126 | `0779d75` | Later-round ⚡ colour follows progress: blue, green, red when full |
| TODAY-127 | `05ffc3c` | Level up shows the topic road; 🗺️ Map; desk books joined as a road |
| TODAY-128 | `f93816e` | Book roads drawn dotted like the textbook road |
| TODAY-129 | `a034438` | Level up and Map roads wind like the textbook road |
| TODAY-130 | `fd17519` | Map roads wind unevenly, each book at its own offset |
| TODAY-131 | `792aeba` | Books with no words left off the desk, Map, Level up and Lessons roads; desk and the page under it framed; repeated counts dropped |
| TODAY-132 | `62ed2f2` | Books lift on hover (no tilt, no dark veil), no ring on the current book, roads scroll with no scrollbar |
| TODAY-133 | `027ef2e` | Map topics as tinted countries with dashed borders; notepad counts tooltip removed |
| TODAY-134 | `0349c1e` | Desk card holds Lessons' roads on its landscape; tinted frame removed |
| TODAY-135 | `2232ad2` | Lessons' roads move into the language banner, out of the desk |
| TODAY-136 | `91ebc41` | Map without subtitle and Close, bolder title and topics; banner Lessons heading dropped |
| TODAY-137 | `0317422` | Map and Level up books show only the ⚡, no stray ▶ |
| TODAY-138 | `d524319` | Level up books shown at once and still, no pop or lift |
| TODAY-139 | `033225f` | Vocab page renders about 3× faster (one-lesson counts skip ordering every book) |
| TODAY-140 | `fc806d8` | World-map Map (islands on a sea); banner Lessons without dashed line, even padding |
| TODAY-141 | `6b57e02` | Map on the real world map, one continent per topic |
| TODAY-142 | `a6e4310` | Full bolts no longer crackle; phone banner ring in the corner |
| TODAY-143 | `de74f55` | Word book ring no longer pushed under the phone top bar |
| TODAY-144 | `31d0fdd` | Word books drawn as flat decks of cards (desk, banner, Map, Level up, notepad) |
| TODAY-145 | `d0e8268` | Map button icon drawn and centred |
| TODAY-146 | `61a4847` | Decks lose the duplicate bar at their foot (desk, banner, Map, Level up, notepad) |
| TODAY-147 | `7d866ac` | Dots between decks centred everywhere |
| TODAY-148 | `09d1a96` | Notepad decks centred, no bar, instant info on hover |
| TODAY-149 | `6991013` | Banner topics aligned left and evenly spaced |
| TODAY-150 | `f58948b` | Notepad decks centred below the rings |
| TODAY-151 | `ad81fbc` | Map removed; Level up stays |
| TODAY-152 | `6c0a2ec` | Dots between decks evenly spaced around the back cards |
| TODAY-153 | `10468ec` | Books to learn oldest first |

Hàm chính: `todayTasks`, `todayTaskCounts`, `taskQueue`, `startTaskSide`, `taskAdvance`, `leftToday`, `limitStudy`, `limitRows`.

### LAYOUT: Sidebar và cách mở bài
| Mã | Commit | Là gì |
|---|---|---|
| LAYOUT-1 | `961cf80` | Hai bên Lessons / Vocabulary riêng, màu xanh dương và xanh lá (V1) |
| LAYOUT-2 | `ba6d9ec` | "One way to study": một sidebar, mỗi bài mở theo cách học của nó |
| LAYOUT-3 | `df9253c` | Bỏ Word bank, sidebar một list |
| LAYOUT-4 | `f5796be` | Một màu ở mọi nơi |
| LAYOUT-5 | `f42c79a` | Khôi phục hai bên như LAYOUT-1: logo chuyển Lessons / Vocabulary, màu xanh lá, list bài riêng; ☰ flashcard và 🎧 Podcast trong Vocabulary; bỏ nút 字 trong bài và trên theater |
| LAYOUT-6 | `d0a1d9b` | Nút vào mode thành nút tròn xếp dọc (Speaking, theater, Podcast / flashcard, Podcast), bỏ ☰ trên thanh công cụ |
| LAYOUT-7 | `dac6f98` | Nút tròn không bao giờ đè thanh công cụ: xếp từ dưới thanh xuống, nằm ở đáy màn khi đủ chỗ |
| LAYOUT-8 | `91183ba` | Sidebar Vocabulary hiện các ngôn ngữ thay cho danh sách bài; bỏ hẳn Tests (📝, ⌘⌥X, công tắc Settings, backup tests) |
| LAYOUT-9 | `fb2edb8` | Logo và tên đổi màu cùng lúc (giữa vòng lật), tên mờ rồi hiện lại cùng nhịp logo |
| LAYOUT-10 | `4182897` | Sidebar Vocabulary: thẻ Vocabulary dưới Today (đếm, chip ngôn ngữ, thanh) mở trang Vocabulary; bỏ ô ngôn ngữ to |
| LAYOUT-11 | `003965a` | Thẻ Vocabulary chiếm hết sidebar: số New/Due/Today, hàng từng ngôn ngữ (bước lộ trình, thanh Done), biểu đồ 7 ngày, buổi đang chờ |
| LAYOUT-12 | `266b0f1` | Thẻ Vocabulary ở sidebar làm lại: nền gradient rực, ô số dạng kính, mỗi ngôn ngữ một thẻ màu riêng (tên đủ, 🆕⏳✅, bước), biểu đồ 7 ngày, nút Open trắng |
| LAYOUT-13 | `673d6cc` | Bộ rule chung (README → Rules, 12 nhóm); màu ngôn ngữ Library = Vocabulary |
| LAYOUT-14 | `f236d92` | Điện thoại: mọi popup chừa 64px trên và dưới (ô sửa, popup tra từ, popup từ, cài đặt, công cụ, thêm thẻ), phần dài cuộn bên trong |
| LAYOUT-15 | `f62a41f` | Bỏ nút giả "Open ›" ở ô Vocabulary trên sidebar (cả ô vốn bấm được) |
| LAYOUT-16 | `785d552` | Căn lại ô Vocabulary trên sidebar: lề 12px, các phần cách 12px, thẻ ngôn ngữ và ô số cách 8px |
| LAYOUT-17 | `487ad4a` | Bỏ viền tím quanh ô Vocabulary trên sidebar khi đang ở Vocabulary |
| LAYOUT-18 | `150bc56` | 🆕 ⏳ ✅ in the exact middle of the toolbar (same middle as the video and list), halfway between the buttons only when too narrow |
| LAYOUT-19 | `964f592` | Text buttons centred on cap height, icon+word selects (Easy, size, speed) centred as one group, count numbers trimmed |
| LAYOUT-20 | `7c079f7` | Fix: icon selects measured after their own padding made Easy grow across the row; they now keep their width |
| LAYOUT-21 | `6b9b024` | Easy/Medium, size and speed pickers are only as wide as the word they show |
| LAYOUT-22 | `4957543` | List Easy/Medium/Hard picker same size as the theater's: 14px, 70px for Easy; icon only on a phone |
| LAYOUT-23 | `82a9cc0` | Time pill centred exactly on the first line (line-height based) |
| LAYOUT-24 | `fe84f1d` | Thẻ Vocabulary: mỗi phần một màu khác hẳn, không còn cặp gần màu (câu đen, dịch xanh dương, pinyin/notes hồng tím hoặc xám, từ xanh lá, nghĩa cam); bỏ bảng màu navy/teal/tím |
| LAYOUT-25 | `6b4168a` | Dọn rác: bỏ 38 rule CSS của màn giấy IELTS cũ (ielts-paper, paper-*, side-cv, with-notes) và các selector/nhánh JS chết theo nó |
| LAYOUT-26 | `d8ca316` | Tối ưu: cờ lượn chỉ dùng transform (không vẽ lại mỗi khung), bể nghe không ghi lại giao diện khi không đổi, list YouTube không dựng lại khi y hệt, đo dòng một lần; tô từ nhanh gấp ~3; sách nạp ngầm chỉ khi bạn để yên 8 giây và không phát video |
| LAYOUT-27 | `9a4d04b` | Đổi tên trong ô giới hạn: Done after → 🎧 Listening, Done returns → ✅ Done |
| LAYOUT-28 | `718f586` | Từ chính trên mặt sau mở đúng popup từ chung; pill căn giữa chữ hoa; nghĩa cách câu 1 dòng |
| LAYOUT-29 | `f1543a3` | Bớt lag: trứng không tự thu khi đang học/nghe, chỉ mục câu và vòng vẽ âm thanh nhẹ hơn; bấm hình Podcast để nghe lại |
| LAYOUT-30 | `b6553a0` | Bớt lag khi chấm thẻ: danh sách bài chỉ vẽ lại khi hiện, nhớ số trứng, không đếm lại thừa |
| LAYOUT-31 | `9b71137` | Nút Clean up lên đầu tab Clean up, không phải cuộn xuống |
| LAYOUT-32 | `34e0c97` | Cửa sổ Clean up cách đều 12px, trong nhóm 8px, ô tick thẳng dòng |
| LAYOUT-33 | `161a427` | Mượt hơn: bỏ blur khi hất màn hình và trên video, cache số Today, lưu và tính trứng lúc rảnh |
| LAYOUT-34 | `8c7f939` | Vòng tiến trình và tia sét bám đúng nút (cả nút Show/Play ở hàng dưới) |
| LAYOUT-35 | `04939a4` | Pixel nguyên: cỡ chữ đánh dấu trong câu, dòng chữ popup chuỗi ngày |
| LAYOUT-36 | `b7cae5b` | Vòng tiến trình vẽ cùng nút, hết lệch nửa pixel khi zoom trình duyệt |
| LAYOUT-37 | `ccc5778` | Popup từ: ô nghĩa nhiều dòng cao lên theo chữ, không tràn khung |
| LAYOUT-38 | `cd01a63` | Sửa thẻ không còn tự qua thẻ khác (task, từ ở bài khác) |
| LAYOUT-39 | `d8d599c` | Tối ưu cho thư viện lớn (100k từ): nhớ danh sách từ/câu/tô từ, dịch trước 24 thẻ, lưu khi rảnh |
| LAYOUT-40 | `512bc6c` | Mở bài/Vocabulary nhanh hơn với 100k từ: nhớ chữ đã chuẩn hoá, từ của thẻ, từ trứng theo bài |
| LAYOUT-41 | `3014ddc` | Import YouTube: nút 简/繁 đổi phụ đề tiếng Trung sang giản thể/phồn thể |
| LAYOUT-42 | `afc847c` | Delete không còn đơ trước hiệu ứng (Lessons và Vocabulary) |
| LAYOUT-43 | `fc50863` | Thẻ học căn giữa đúng pixel nguyên (hết lệch 0,5 px) |
| LAYOUT-44 | `c2ef80a` | Lưu/Undo nhẹ (câu trứng lưu riêng), Delete mượt hơn, vòng nghe hết lệch, câu đã bỏ không quay lại |
| LAYOUT-45 | `1b5d81e` | Lưu bài theo từng phần 200 thẻ, chỉ ghi lại phần có thẻ đổi (bài 4.000 thẻ: ~0,4 s → ~0,1 s) |
| LAYOUT-46 | `d796c70` | Lưu bài bị lỗi (đầy bộ nhớ…) thì lần sau ghi lại đủ; xoá phần thừa một lần |
| LAYOUT-47 | `2e7096f` | Mở danh sách từ nhanh hơn (~0,6–0,9 s → ~0,3 s): vẽ một lần, thanh bên khi rảnh, nhớ từ từng bài, câu trứng lưu theo 200 thẻ |
| LAYOUT-48 | `db6b9e6` | Vocabulary mở nhanh hơn (~0,38 s → ~0,15 s), Delete nhẹ hơn (~0,14 s → ~0,08 s), lưu khi học danh sách từ nhẹ hơn, dò trứng chia nhỏ khi rảnh |
| LAYOUT-49 | `ac423e5` | Bài dài (4.000 thẻ): ☰ Full ~2 s → ~0,1 s, Delete ~1 s → ~0,13 s, Undo ~0,8 s → ~0,27 s, Show ~0,27 s → ~0,05 s |
| LAYOUT-50 | `c4a5313` | Mở bài 4.000 thẻ lần đầu ~0,4 s → ~0,09 s; Undo ~0,3 s → ~0,17 s (chỉ dựng lại thẻ đã đổi) |
| LAYOUT-51 | `be9b6e2` | Import YouTube: cờ của bài luôn hiện, cán ngang trượt vào từ trái, bấm để chọn ngôn ngữ bất kỳ (vd học Trung với phụ đề Anh) |
| LAYOUT-52 | `d99dbde` | Import YouTube: bỏ nút cờ nhỏ, dùng cờ to (như cờ chạy vào khi học) ở mép trái màn hình, bấm vào cờ để chọn ngôn ngữ |
| LAYOUT-53 | `6628996` | Thư mục bài ở sidebar chứa nước thay cho thanh màu: còn nhiều thẻ phải học thì đầy, học hết thì cạn; bom chạy trên dây cháy riêng, hết chồng chéo; hàng ngôn ngữ ở Vocabulary cũng có nước |
| LAYOUT-54 | `2061b96` | Dây cháy chậm của bom tự huỷ trở lại màu xanh (màu chủ đạo của app) |
| LAYOUT-55 | `9cef38c` | Dây cháy của bom ở thư mục sidebar thật sự xanh (trước bị một quy tắc khác đè thành xám), đoạn đã qua nhạt đi |
| LAYOUT-56 | `e4654b7` | Máy cảm ứng (điện thoại, iPad) luôn dùng giao diện điện thoại ở cả app, dọc hay ngang như nhau: sidebar dạng ngăn kéo, thanh dưới, popup từ, Today/Library một cột; máy tính giữ giao diện máy tính từ 821px |
| LAYOUT-57 | `0d8421e` | Tối ưu tốc độ: bỏ selector [style*=none] trong :has (mỗi lần đổi style tính lại cả trang ~15 ms → 0,04 ms; theater đang phát nhẹ hơn ~10 lần), không ghi DOM khi đứng yên (thanh media, zap-spent, snapFocus), poll ô sửa bỏ qua khi ẩn |
| LAYOUT-58 | `0788a41` | Dọn code chết: 2 hàm không ai gọi, 2 keyframes và 13 biến CSS không ai đọc, 1 style thừa (~7,8 KB) |
| LAYOUT-59 | `706208d` | Dọn lỗi: đổi tên hàm trùng biến có sẵn của trình duyệt (screenTop), bỏ dấu cách đặc biệt trong regex, bỏ 1 luật CSS trùng |
| LAYOUT-60 | `e9bf713` | Dọn rác: extension 1.6.94 bỏ hằng SPEAK_ICON và hàm placeTip không ai dùng trong reader.js |
| LAYOUT-61 | `31c3716` | Chuyển bài nhanh hơn: ô tên bài và ô chữ tự giãn đo một lần sau khi dựng xong, chữ trên bìa không ảnh nhớ cỡ chữ đã tìm thay vì dò lại mỗi lần dựng sidebar |
| LAYOUT-62 | `b130ab8` | Thư mục bài ở sidebar: thanh trạng thái (New/Due/later/Done) quay lại; nước đổi chiều: chưa học thì cạn, học hết thì đầy (cả hàng ngôn ngữ ở Vocabulary). |
| LAYOUT-63 | `66aabbe` | Thanh trạng thái thư mục bài: bỏ khe trắng giữa các đoạn màu. |
| LAYOUT-64 | `d017983` | Bỏ nước trong thư mục bài ở sidebar (Lessons và Vocabulary); chỉ còn thanh trạng thái. Thẻ ngôn ngữ ở Vocabulary vẫn có nước. |
| LAYOUT-65 | `fdda7fa` | Thanh trạng thái thư mục bài: khe giữa các đoạn màu quay lại, mỏng 1 px. |
| LAYOUT-66 | `5610f30` | Rê chuột vào thư mục bài: số ⏳ đếm mọi thẻ đang học (đến hạn + chưa đến hạn), ba số cộng lại bằng tổng; thanh vẫn tách cam/xám. |
| LAYOUT-67 | `b08bced` | Bỏ nước ở thẻ ngôn ngữ của Vocabulary, giống thư mục bài; xóa luôn code nước không còn dùng. |
| LAYOUT-68 | `a47c318` | Ô rê chuột của thư mục bài: các nhóm số (tổng, 🆕, ⏳, ✅) cách đều nhau. |
| LAYOUT-69 | `61fd51f` | Ô thông tin thư mục: các nhóm số cách nhau một khoảng trống thường. |
| LAYOUT-70 | `1633c51` | Ô bài: thanh mảnh 'đã xem một lượt' và nhãn ✓ Checked khi xem hết |
| LAYOUT-71 | `2b1710f` | Bỏ thanh thứ 2; 'đã xem một lượt' thành dải bookmark góc trên phải ảnh, xanh dần, xem hết thì xanh hẳn có ✓ |
| LAYOUT-72 | `ff9f2aa` | Bookmark 'đã xem' đẹp hơn: gấp mép, đuôi V, bóng đổ, xanh dần, xem hết thành vàng có ✓ |
| LAYOUT-73 | `b1a59a8` | Bookmark 'đã xem' theo 4 màu nhà: Ravenclaw <25%, Hufflepuff <50%, Slytherin <100%, Gryffindor khi xem hết có ✓ vàng |
| LAYOUT-74 | `3104968` | Đổi thứ tự màu bookmark: Ravenclaw → Slytherin → Hufflepuff → Gryffindor |
| LAYOUT-75 | `0b4931d` | Thêm giao diện Wizard (🪄): nền giấy da / lâu đài đêm, chữ khắc Cinzel, chọn 1 trong 4 nhà để đổi màu chính của app |
| LAYOUT-76 | `a3ad362` | Wizard thành cả thế giới phù thủy: cảnh lâu đài trên Today, khung vàng đôi, nút dấu sáp, chữ khắc thay chữ chấm, con trỏ đũa phép có tia lấp lánh, icon 📜🗝️🔮🪄⚡📖 |
| LAYOUT-77 | `3ae7a1a` | Wizard look thành cả thế giới phù thủy: bỏ ô chọn nhà, 4 nhà cùng hiện (khiên 4 màu, 4 cờ nhà trên Today, Ravenclaw = Lessons, Slytherin = Vocab/New, Hufflepuff = Due, Gryffindor = Again), nến bay, snitch bay qua, cánh snitch ở vòng thẻ, góc sách phép, dấu sáp, icon vàng, khung theater vàng |
| LAYOUT-78 | `5d6e6a7` | Wizard: ô cỡ chữ/tốc độ trong theater hết nền sáng chữ sáng; con trỏ đũa vẽ lại, đầu đũa chỉ lên trái đúng điểm bấm; nến không còn đè dải chụp ảnh và quầng Focus; dọn luật CSS thừa, xóa khóa house cũ |
| LAYOUT-79 | `c7229b8` | Tăng tốc: so sánh tên dùng chung, co tên sách đo một lượt, căn đầu trang và tên bài để khung sau |
| LAYOUT-80 | `2bee380` | Mượt hơn khi rê chuột: chỉ dò chữ trong vùng có chữ, chú thích không còn đánh thức bộ theo dõi toàn trang, nhớ sẵn kiểu màn hình cảm ứng, sách nhô lên êm hơn |
| LAYOUT-81 | `bc3f684` | Chạy ngầm nhẹ hơn: nhớ sẵn vị trí bong bóng, thanh nghe và vòng camera nghỉ khi tab ẩn |
| LAYOUT-82 | `b39f1fe` | Mở bài: vẽ trước 40 dòng thay vì 120, phần còn lại vẽ lúc rảnh; đổi bài trên điện thoại nhanh gần gấp đôi |
| LAYOUT-83 | `033205a` | Nút tốc độ/cỡ chữ căn giữa theo nét thật của biểu tượng và số; đồng hồ ngang hàng với số |
| LAYOUT-84 | `cb0c924` | Cờ ruy băng tiến trình trên thư mục, đầu thư mục và Up next của Today, cỡ theo từng chỗ |
| LAYOUT-85 | `9bc7dff` | Hiệu ứng mở/đóng thư mục: sách bay ra đúng chỗ và bay ngược vào thư mục |
| LAYOUT-86 | `4e1ae3f` | Cờ ruy băng trên mọi bìa sách (trong thư mục, đầu thư mục, kệ, bảng chọn chủ đề); hiệu ứng mở thư mục chỉ còn thư mục phóng thành phần đầu |
| LAYOUT-87 | `5fac554` | Dấu ✓ trên cờ vẽ đúng cỡ từng cờ và nằm giữa; mở thư mục: nắp mở ra rồi nội dung hiện dần |
| LAYOUT-88 | `1e1e55a` | Mở thư mục/quay lại: vuốt trái/phải, kệ trượt ra khi thư mục trượt vào và ngược lại |
| LAYOUT-89 | `536b2e3` | Trượt thư mục: thư mục trượt qua dưới chuột đứng yên không còn tự xòe sách |
| LAYOUT-90 | `c63b0d7` | Mở/đóng thư mục giữ nguyên khung Today, không vẽ lại nên hết nháy |
| LAYOUT-91 | `e767a30` | Trượt thư mục không còn cuộn danh sách lên/xuống, khung Today đứng yên, chỉ còn một chuyển động ngang |
| LAYOUT-92 | `9f1f6e9` | Bấm lại 📊/＋ thì vẫn ở nguyên trang; Add: "Add to … in [thư mục]" trên một dòng, nút chọn thư mục vẽ thành thư mục nằm ngang theo màu thư mục (cả hộp YouTube), bỏ chữ Topic |
| LAYOUT-93 | `b6bcc95` | Menu chọn thư mục không còn tự đóng khi trang cuộn (bấm mà không mở); menu đi theo nút, chỉ đóng khi nút ra khỏi màn hình |
| LAYOUT-94 | `ac05e3e` | Chỉ một tên "New topic" ở mọi nơi (không "…", không bị cắt trong Pick a shelf); bỏ chữ "in" ở Add; nút biểu tượng trong menu thư mục căn giữa khi chỉ có 2 |
| LAYOUT-95 | `1a2a4d6` | Nút biểu tượng trong menu thư mục giãn đều (khoảng hai bên bằng khoảng giữa) |
| LAYOUT-96 | `1a82654` | Nút thư mục liền một khối (tai xiên như sidebar); ô nét đứt No topic/New topic rộng hơn, căn giữa; mũi tên Restore thẳng hàng chữ |
| LAYOUT-97 | `bb2c7ef` | Tai nút thư mục vẽ y như thư mục ở sidebar; mũi tên Restore thẳng (←), cùng đường giữa với chữ |
| LAYOUT-98 | `31f6c16` | Nút thư mục: tai là mặt sau (tối hơn, thấp 6px), có đường sáng ngang ngăn với mặt trước |
| LAYOUT-99 | `f267ded` | Nút thư mục vẽ 3 lớp bo tròn: tai, mặt sau, mặt trước thấp hơn lộ mép mặt sau |
| LAYOUT-100 | `9becb4c` | Nút thư mục vẽ như thư mục Mac: mặt sau có tai cong mượt, tờ giấy trắng ló ra, mặt trước thấp hơn |
| LAYOUT-101 | `3cb7206` | Nút thư mục ở giao diện pixel: tai vuông, xuống thẳng, không bậc thang |
| LAYOUT-102 | `89c4c31` | Gộp một bên: thanh bên chia thư mục theo ngôn ngữ, trang bài có tab Cards / Words, logo 字 mở Vocab (Today cũ), bỏ trang Words và lộ trình 7 bước |
| LAYOUT-103 | `541cefc` | Hoàn tác bản gộp vào Lessons; bỏ chuyển đổi, chỉ còn Lessons, toàn bộ Vocab (thẻ ngôn ngữ, banner, nút, sách bài theo ngôn ngữ thay lộ trình, kết quả) nằm trong trang task |
| LAYOUT-104 | `78c60a0` | Word books and lessons show the finished flag when all their words are Done |
| LAYOUT-105 | `a029b85` | Sidebar keeps the Today notepad when every lesson is a word book |
| LAYOUT-106 | `8d6faeb` | Topic folder button level with the box beside it in Add and the YouTube box |
| LAYOUT-107 | `42d36a4` | No focus ring after a click, app-wide |
| LAYOUT-108 | `0779d75` | YouTube window: rows split evenly, topic menu inside |
| LAYOUT-109 | `a9e2ad4` | Word list leaves a right margin for the round buttons |
| LAYOUT-110 | `a849898` | Word list right margin for the round buttons taken back out |
| LAYOUT-111 | `45cee8f` | Cleanup: four overridden CSS values folded away |
| LAYOUT-112 | `30919dd` | Sidebar folder covers show their own status bar |
| LAYOUT-113 | `dc8e67d` | Folder covers: upright status bar on the right edge |
| LAYOUT-114 | `47e8693` | All small covers get the upright status bar |
| LAYOUT-115 | `58ac168` | Upright bar clear of the ✓ ribbon and the edge |
| LAYOUT-116 | `8721fd9` | Upright bar centred on the visible cover |
| LAYOUT-117 | `225eaee` | Upright bar on the edge, long, evenly spaced |
| LAYOUT-118 | `aaeb3da` | ✓ ribbon in line with the upright bar; notepad CSS folded |
| LAYOUT-119 | `320a091` | Folder bar longer, follows the folder front at any size |
| LAYOUT-120 | `c63caeb` | Cleanup: unused code and 64 doubled CSS rules folded |
| LAYOUT-121 | `61c0c03` | Cover-name fitting cached across visits, measured in one pass |
| LAYOUT-122 | `70bdb6a` | Small-cover ✓ ribbon flush right, bar centred under it |
| LAYOUT-123 | `7cfb973` | Status bars in Hogwarts house colours, Done stands out |
| LAYOUT-124 | `c5996c4` | Done bar plain scarlet, no edge |
| LAYOUT-125 | `7994808` | Status bars in ribbon order: New, later, Due, Done |
| LAYOUT-126 | `8a84f2c` | Status bars: three kinds like the counts |
| LAYOUT-127 | `7f78ae1` | Status bars without gaps |
| LAYOUT-128 | `60faa2b` | ✓ ribbon covers the cover edge, bar re-centred |
| LAYOUT-129 | `4271146` | ⚡ above cover names; Due green; ribbon overhang reverted |
| LAYOUT-130 | `5da696a` | No hover jitter on lifted covers and buttons; ☰ List; x/x always on books |

Hàm chính: `switchToLesson`, `setAppMode`, `syncModeButtonHighlights`, `lessonInMode`, `lessonShown`, `bookHidden`.

### FOCUS: Chế độ focus (toàn màn hình khi học)
| Mã | Commit | Là gì |
|---|---|---|
| FOCUS-1 | `db44c63` | Ẩn sidebar, cảnh dịu đổi mỗi lần chấm |
| FOCUS-2 | `970a1f2` | Khung ôm nội dung, nằm giữa màn hình |
| FOCUS-3 | `e981763` | Một ✕ chung ở góc phải trên; thanh công cụ ở mép trên |
| FOCUS-4 | `16a2b79` | 18 cảnh, không cảnh tím |
| FOCUS-5 | `3921081` | Bấm lá cờ không còn thoát mode; chỉ thoát bằng ✕ |
| FOCUS-6 | `1a9077c` | Điện thoại: chạm cờ để thoát, không có ✕ (máy tính giữ ✕) |
| FOCUS-7 | `adac075` | Điện thoại: thanh trên sát mép, không chừa chỗ cho ✕ |
| FOCUS-8 | `abc1ae4` | Thanh trên cân hai bên: cờ cách mép trái bằng ✕ cách mép phải |
| FOCUS-9 | `2799b23` | Thông báo streak tắt ngay khi chạm, bấm hay gõ phím; ✕ thoát focus kèm tắt luôn thông báo |
| FOCUS-10 | `6b345f3` | Vuốt: nền đổi sẵn sang màu của thẻ sau (chọn trước, khớp khi thẻ ra); huỷ vuốt thì về màu cũ |
| FOCUS-11 | `f4f3f59` | Mặt trước kiểu nghe (cảnh vẽ, biển Definition): cảnh luôn nằm giữa thẻ, chữ ẩn dài (định nghĩa) không còn đẩy cảnh lên trên |
| FOCUS-12 | `197107e` | Camera trong mode học (⚙️ 📷): khung chữ nhật kéo đi và chỉnh cỡ được như bong bóng trứng, ghi âm, ghi màn hình, lưu file |
| FOCUS-13 | `195ca7c` | Nút ✕ thoát mode học và bộ đếm lượt nghe cùng tầng với các nút khác, không nổi lên trên camera |
| FOCUS-14 | `84a6ed8` | Ghi màn hình: báo khi không thu được hình (quyền Screen Recording của macOS), mở sẵn chọn tab; trình phát bản ghi màu tối, gọn |
| FOCUS-15 | `05fec41` | Trình phát bản ghi cân đối với khung camera: cùng bề rộng, thẳng mép, cùng bo góc; Save rộng và ✕ tròn ở dưới |
| FOCUS-16 | `f7d3d9f` | Trình phát bản ghi: Save và ✕ thành biểu tượng tròn nhỏ; ghi âm gọn một hàng, ghi màn hình để biểu tượng ở góc video |
| FOCUS-17 | `f44b61d` | Camera: nút 💬 ghi lại lời bạn nói thành phụ đề ngay trên khung, theo ngôn ngữ bài đang học, không chấm điểm |
| FOCUS-18 | `ef1bcd1` | Phụ đề lời nói chuyển ra khung riêng ngay dưới camera, chữ to hơn; trình phát bản ghi xếp dưới nó |
| FOCUS-19 | `541c64c` | Phụ đề lời nói giữ lại toàn bộ, cuộn để xem lại; chữ nhỏ hơn, khung cao hơn (tới 200 px), mỗi cụm một dòng |
| FOCUS-20 | `1a7965e` | Bấm vào phụ đề để phóng to mượt thành bảng lịch sử lời nói; lịch sử giữ suốt buổi học (tắt 💬/camera vẫn giữ), rời hẳn mode học mới xoá |
| FOCUS-21 | `5055b21` | Bỏ nút ✕ của bảng lịch sử lời nói: bấm ra ngoài hoặc Esc là đóng |
| FOCUS-22 | `83d5742` | Phụ đề: tắt camera (✕) rồi bật lại vẫn nhận diện tiếp; mỗi lần nghe lại dùng bộ nhận mới, chờ một chút sau khi dừng, báo nếu trình duyệt từ chối |
| FOCUS-23 | `07ca9c1` | Bảng lịch sử lời nói: bỏ tiêu đề What you said, lề trên dưới bằng nhau |
| FOCUS-24 | `4aab14e` | Phụ đề: sang tab/app khác thì tạm dừng rồi tự nghe lại khi quay về (trước đây có thể tắt hẳn); đổi sang bài khác ngôn ngữ thì nghe theo ngôn ngữ mới |
| FOCUS-25 | `807eb2e` | Dọn dẹp: phụ đề chỉ thêm dòng mới thay vì vẽ lại toàn bộ, gộp luật CSS trùng, cuộn phụ đề trên điện thoại chắc chắn hơn |
| FOCUS-26 | `6ee9514` | Camera 2 chế độ: nổi (kéo đi được) hoặc ghim bên phải thành cột (hình trên, phụ đề dưới), phần học co lại bên trái không bị che; kéo mép trái đổi độ rộng; điện thoại chỉ có nổi |
| FOCUS-27 | `f8468de` | Nút 💬 bật/tắt thì khung phụ đề hiện/ẩn theo; nội dung vẫn giữ, bật lại thấy đủ |
| FOCUS-28 | `2b7c5af` | Camera ghim bên phải: phụ đề và trình phát nằm thẳng trên cột, bỏ khung lồng trong khung |
| FOCUS-29 | `22df982` | Camera ghim: phụ đề luôn bật (hiện Listening… khi chưa nói), ẩn nút 💬, bỏ đường kẻ ngang trên trình phát |
| FOCUS-30 | `29a3fb9` | Phụ đề: chữ Listening có 3 chấm nhấp nháy lần lượt khi chưa nói, cả khi ghim lẫn khi nổi |
| FOCUS-31 | `6de34c3` | Bỏ chữ Listening, chỉ còn 3 chấm nhấp nháy khi chưa nói |
| FOCUS-32 | `8efd4da` | 3 chấm chờ nói căn đúng giữa dòng |
| FOCUS-33 | `7a2364d` | Cỡ chữ phụ đề 14 → 17 px (dòng 24 px), 3 chấm vẫn giữa dòng |
| FOCUS-34 | `008d58a` | Camera ghim: các nút trên cùng sát ✕ như bình thường (trước bị tách 52 px), New/Due/Done về đúng giữa phần học; phụ đề 18 px |
| FOCUS-35 | `96b72d5` | Phụ đề: lỗi mạng của dịch vụ nhận giọng tự thử lại im lặng (không còn thông báo 'needs the internet' rồi tắt); nếu bỏ cuộc thì giữ phụ đề và ghi một dòng lý do ngay trong khung |
| FOCUS-36 | `e9b176e` | Phụ đề: câu nói ở mỗi thẻ (dòng theater, từ) tách khỏi thẻ trước một khoảng (16 px trong khung, 24 px trong bảng lịch sử), không kẻ dòng |
| FOCUS-37 | `b8ad565` | Thanh trên khi học cân đối: mọi nút cao 40px, cách nhau 8px (bể nước, Loop, 🆕⏳✅, 🔊, tốc độ, ✕) ở Speaking/flashcard giống theater; ✕ đọc được trên cảnh Speaking |
| FOCUS-38 | `ee0e6b6` | Camera: phụ đề lời bạn nói thành thanh kiểu Google Meet ở giữa đáy màn hình (3 dòng mới nhất, theater nằm giữa dưới video), chat Speaking và phụ đề video đẩy lên trên; bỏ ghim cột bên phải; thêm nút ⤡ thu camera thành bong bóng tròn 64px, click mở lại |
| FOCUS-39 | `eed3d3c` | Thanh phụ đề camera ở theater thành hộp thứ 3 của cụm phụ đề video (cùng bề rộng, cách 8px, cả cụm nâng lên); khoảng cách giữa các thẻ 16px ở thanh, 40px ở bảng lớn; đóng bảng lớn: chữ mờ đi trước, thanh hiện chữ lại sau, hết nhảy chữ |
| FOCUS-40 | `c0e9c1a` | Nút ✕ tắt camera lên góc trên phải khung, cách mép trên và mép phải 12px (bằng hàng nút cách đáy 12px) |
| FOCUS-41 | `b441ff4` | Sửa lỗi cụm phụ đề: thanh phụ đề camera nằm hẳn trong cụm phụ đề video (không còn nâng bằng hiệu ứng chậm rồi đè nhau), luôn cách 8px, cùng bề rộng, đi cùng một khối; bật 💬 là thanh và ··· hiện ngay |
| FOCUS-42 | `84e54cd` | Phụ đề camera: sang thẻ mới hiện ··· ngay ở đầu phần thẻ đó; thanh nhỏ và bảng lớn chung một khoảng cách (dòng cách 8px, giữa các thẻ 24px), chữ 18px cả hai |
| FOCUS-43 | `d555be9` | Thanh phụ đề camera trong cụm theater dùng đúng cỡ chữ của hộp dịch (theo Aa 100/125/150%); 3 dòng tính theo cỡ chữ đó |
| FOCUS-44 | `d9e4c80` | 💬 đọc chính tả nghe đúng ngôn ngữ bạn nói: Interpreter (luyện dịch) theo cờ phụ đề nếu có, mode khác theo cờ tiếng; đổi mode/cờ là đổi ngay |
| FOCUS-45 | `6f7de5b` | Nút ngôn ngữ cạnh 💬 trên camera: hiện ngôn ngữ đang nghe (EN, VI, 中, 繁, 日, 한), Auto theo cờ bài, chọn tay thì sáng trắng và nhớ theo từng bài |
| FOCUS-46 | `048b820` | Chữ phụ đề camera 18px ở mọi mode (bỏ FOCUS-43); theater lấy 18px làm mức Aa 100%, lớn dần theo Aa: 22px ở 125%, 27px ở 150% |
| FOCUS-47 | `63ed3cb` | Nút ngôn ngữ camera: 🌐 cho Auto, cờ khi chọn tay; mở hàng ngang giống nút dịch ở theater, cờ theo thứ tự thường (🇨🇳 🇹🇼 🇰🇷 🇯🇵 🇬🇧 🇻🇳) |
| FOCUS-48 | `c2105e2` | Hàng chọn ngôn ngữ camera canh giữa khung camera (giữa hàng nút), chỉ dịch khi sát mép màn hình |
| FOCUS-49 | `1515821` | Đang mở hàng chọn cờ thì nút camera luôn hiện (không theo hover); chọn xong, bấm ra ngoài hoặc tắt camera thì trở lại bình thường |
| FOCUS-50 | `94f6ceb` | Phụ đề camera 20px (Aa 25/30px), dòng sít như sub video (padding 8/16, cùng thẻ không cách, khác thẻ 16px), cuộn được bằng lăn chuột; ··· hiện ngay khi sang dòng mới; chép lời không bao giờ tự dừng, tự chạy lại, mất mạng thì 💬 vàng ⚡ rung; nút 1x cân giữa; ô Type the meaning chỉ hiện khi bấm 🔍
| FOCUS-51 | `1b9e4e2` | Bật camera là có phụ đề luôn (bỏ nút 💬); mất mạng hiện dòng ⚡ vàng trên thanh phụ đề; sửa lỗi thanh phụ đề bị xoá (trùng tên class với hiệu ứng tia điện) và lỗi mất thanh khi theater vẽ lại |
| FOCUS-52 | `01ea826` | Phụ đề camera ngoài theater rộng cố định 720px (như theater), không co thành cột hẹp |
| FOCUS-53 | `d3f3a76` | Phụ đề camera: Auto nghe theo ngôn ngữ của từng thẻ (Anh → Hàn đổi ngay), câu nói dở giữ đúng thẻ của nó |
| FOCUS-54 | `f094f99` | Bong bóng camera thu nhỏ to hơn: 96px thay vì 64px, nhìn rõ mặt |
| FOCUS-55 | `518b083` | Phụ đề camera không còn chết sau một lúc: trình nghe bị treo (chữ xám kẹt 4 giây, im 30 giây, đổi ngôn ngữ không xong) tự mở lại |
| FOCUS-56 | `2816bb9` | Thanh phụ đề camera có thanh cuộn mảnh bên phải như bảng lớn, tay cầm dài theo phần đang thấy |
| FOCUS-57 | `c51288a` | Thanh cuộn của thanh phụ đề nằm sát mép phải như bảng lớn, cùng một kiểu |
| FOCUS-58 | `4fc68de` | Phụ đề: bảng lớn cũng mờ mép trên khi cuộn; thanh cuộn trong/ngoài cách viền 8px; nói tiếp là tự về câu đang nói |
| FOCUS-59 | `452b9c6` | Một kiểu nút tốc độ cho cả app (Lessons, Vocabulary, theater): icon đồng hồ, chữ liền sau icon căn theo 1.25x, bề rộng cố định nên 1x không co lại |
| FOCUS-60 | `55e91c4` | Nút tốc độ: cụm icon + chữ căn giữa nút, cùng bề rộng theo 1.25x |
| FOCUS-61 | `383c0f1` | Dictate luôn theo cờ trên thanh trên cùng (bỏ ô chọn ngôn ngữ của camera); cờ trong theater đổi theo câu đang học; nhấp đúp (chạm hai lần) để thu nhỏ camera, chạm một lần vẫn chỉ di chuyển |
| FOCUS-62 | `497f824` | Thanh phụ đề dictate kéo lên xuống được ở mọi mode như phụ đề theater (nắm mép trái/phải trên máy tính); theater: kéo cả khối, mode khác: nhớ vị trí |
| FOCUS-63 | `826d0f2` | Trả lại nút chọn ngôn ngữ của camera: mặc định Auto theo cờ tổng, chọn tay khi tiếng bài một ngôn ngữ mà nói ngôn ngữ khác; nhớ theo từng bài thật (cả trong lượt Today trộn) |
| FOCUS-64 | `9f41a4e` | Camera: một luật cho cả hai cỡ — chạm/nhấp một lần (không kéo) là đổi cỡ (to ⇄ bong bóng), kéo chỉ di chuyển; bỏ nút ⤡ và nhấp đúp |
| FOCUS-65 | `77529af` | Toàn màn hình khi vào focus (công tắc ⛶ Full screen trong ⚙️, mặc định bật): chỉ thấy app, ra khỏi học thì thoát; đổi thẻ/từ/bài/theater trong lượt vẫn giữ |
| FOCUS-66 | `3efb6b0` | Menu cờ ngôn ngữ của camera không còn treo: tự đóng khi chạm ra ngoài (kể cả camera), Esc, camera thu nhỏ/tắt, hay sang thẻ khác |
| FOCUS-67 | `e3876ff` | Bong bóng camera nhỏ có nút ✕ nhỏ trên viền góc phải để tắt camera |
| FOCUS-68 | `cd8f7d8` | Cờ là ngôn ngữ của tiếng: khi học, cờ trên cùng (và Auto của chính tả camera) theo cờ bài, không theo chữ phụ đề; bài để Auto vẫn đọc theo chữ của câu |
| FOCUS-69 | `0df322b` | Ngôn ngữ theo thẻ đang hiện: cờ, bể nước, chính tả camera đọc từ một chỗ (thẻ không video và từ vựng theo chữ, dòng video theo cờ bài); mặt trước chỉ tô nghĩa khớp nguyên từ, không tô chữ lẻ như "Tôi"; cờ vẫy từ trái to hơn (136×102) |
| FOCUS-70 | `383038a` | Ghi chú ở Speaking thành bong bóng suy nghĩ nhỏ cạnh đầu người kia (chữ nhỏ, tối đa 2 dòng trọn), rê vào mở to; dòng gõ nghĩa trong popup từ sát hàng nghĩa như các hàng khác |
| FOCUS-71 | `adde695` | Cờ đổi ngay tại chỗ: cờ mới quét qua cờ cũ từ phía cán, mép mờ mềm (cờ to bên trái, cờ nhỏ ở trên, cờ cửa sổ YouTube), không chạy ra rồi chạy vào; bỏ viền quanh cờ khi chọn |
| FOCUS-72 | `9cef38c` | Trên điện thoại chạm thanh phụ đề dictate rồi vuốt lên xuống để dời (vị trí được nhớ); quả trứng tự né thanh phụ đề, không đè lên nữa |
| FOCUS-73 | `2f56e6d` | Thẻ trộn ngôn ngữ (câu hỏi tiếng Anh, lời tiếng Hàn): ngôn ngữ thẻ là ngôn ngữ của đa số dòng (hỏi + đáp), cờ và dictate theo đó; mỗi dòng vẫn đọc bằng ngôn ngữ của nó |
| FOCUS-74 | `192f4ac` | Nút cờ dictate trên camera tròn nhỏ (góc dưới trái, 28 px); Auto hiện thẳng cờ ngôn ngữ đoán được theo thẻ (không còn quả địa cầu), trong hàng chọn cờ đoán được có viền trắng |
| FOCUS-75 | `eda9aa1` | Cờ đổi tại chỗ: bỏ nhoè và loé sáng khi quét, cờ mới và cờ cũ to bằng nhau nên không còn thấy viền cờ cũ bọc quanh cờ mới |
| FOCUS-76 | `488db2f` | Camera tròn nhỏ: nút cờ nằm giữa dưới, bên trong vòng tròn, cách mép 12px như camera to |
| FOCUS-77 | `f02bd83` | Chữ chính tả camera thành bong bóng chat có đuôi chỉ vào camera, tự nằm bên trái/phải (hoặc trên/dưới khi chật) và đi theo camera khi kéo; không còn nằm trong khung phụ đề theater hay thanh dưới màn hình |
| FOCUS-78 | `3067ff3` | Camera nhỏ thành thanh sóng âm (cờ + 7 vạch nhảy khi nghe), chữ đi kèm sub (theater: dưới sub; nơi khác: thanh dưới đáy); camera to: bong bóng trên/dưới, rộng bằng camera, căn giữa |
| FOCUS-79 | `cf5b049` | Camera về như trước FOCUS-77 (khung, dạng nhỏ là bong bóng tròn 96 px); chữ bạn nói ở dải tối dưới cùng kiểu Google Meet, cả màn hình học đẩy lên, đúng 3 dòng, lề trên dưới bằng nhau (116 px máy tính, 96 px điện thoại) |
| FOCUS-80 | `c9e3e28` | Dải dictate trượt lên/xuống mượt, màn hình đẩy lên theo; bảng lớn mở ra từ dải không còn lộ nền sáng; dải trong theater cùng màu #0f0f0f, không còn ranh giới |
| FOCUS-81 | `976b07d` | Dải sub không còn màu riêng: lấy đúng nền trang phía trên (theater đen, đất của cảnh Speaking, nền flashcards/Vocabulary), chữ trắng trên nền tối, chữ đậm trên nền sáng |
| FOCUS-82 | `706208d` | Nền của trang (theater, cảnh Speaking, trang flashcards/Vocabulary, lớp tối sau popup) giữ nguyên phủ cả màn hình, dải sub trong suốt, chỉ nội dung co lên; đổi cảnh thì nền dưới dải đổi cùng lúc |
| FOCUS-83 | `61fc622` | Camera và bong bóng trứng kéo được khắp màn hình, cả lên dải phụ đề nói và phụ đề theater, nằm yên chỗ đã thả |
| FOCUS-84 | `43a3e80` | Khi dải phụ đề nói mở, hàng nút dưới flashcards/Speaking/Vocabulary hạ sát dải (bỏ 16 px trống thừa) |
| FOCUS-85 | `c3258e4` | Khi dải phụ đề đang bật, thẻ dài cuộn được như thường (vùng nội dung tự cuộn, kết thúc ngay trên thanh nút), sang thẻ mới thì về đầu |
| FOCUS-86 | `6ed9b45` | Thẻ Vocabulary co lại và đẩy lên mượt theo dải phụ đề từng khung hình, không còn khựng giữa chừng rồi nhảy ở cuối (viewH theo độ cao dải đang chạy) |
| FOCUS-87 | `8b4af03` | Camera và trứng (cùng menu, bản ghi, trứng bay, màn nở) luôn nằm trên dải phụ đề nói, click và kéo được cả khi đè lên dải |
| FOCUS-88 | `087a5d1` | Dải chữ camera khi mất mạng chỉ ghi "⚡ No connection…" (bỏ "trying again", dấu ba chấm liền sau connection) |
| FOCUS-89 | `67ff148` | Bể nước trong theater (YouTube) dâng dần theo số dòng đã đánh dấu xanh/đỏ, đủ hết thì đầy |
| FOCUS-90 | `60d8277` | Phụ đề camera: khi app đang phát tiếng thì không nghe, hiện sóng âm; im 0,4 giây thì nghe lại |
| FOCUS-91 | `7e020a1` | Sóng âm trên dải phụ đề camera kéo dài hết bề ngang dải |
| FOCUS-92 | `8c158d6` | Sóng âm phụ đề camera ngắn lại (30 vạch) nằm giữa dải |
| FOCUS-93 | `1e5ba2c` | Sóng âm phụ đề camera tự nhiên hơn: 28 vạch mảnh, cao giữa thấp dần hai đầu, mỗi vạch nhịp riêng, màu dịu |
| FOCUS-94 | `10c0d2b` | Phụ đề camera bỏ sóng âm, dải giữ nguyên; chỉ ngừng nghe khi app thật sự phát tiếng (giọng đang tải không tính) |
| FOCUS-95 | `9a9a663` | Đổi nền focus sau mỗi thẻ không còn bắt tính lại style cả trang (~14 ms → ~0,4 ms): mỗi cảnh ghi thẳng màu nền, không đổi biến màu trên html; nhìn y như cũ |

Hàm chính: `syncFocus`, `pickFocusScene`, `FOCUS_SCENES`, nút `#focusExit`.

### CLOCK: Đồng hồ học
| Mã | Commit | Là gì |
|---|---|---|
| CLOCK-1 | `06f8d2c` | Đồng hồ chỉ chạy khi học, lưu theo ngày |
| CLOCK-2 | `4d8c3a8` | Một đồng hồ mờ kính nổi, kéo đi được, nhớ chỗ |
| CLOCK-3 | `2b33b9c` | Gỡ hẳn đồng hồ học (về như V1) |

Hàm chính: `studyingNow`, `placeStudyClock`, `STUDY_TIME_KEY`, `#focusClock`.

### MOVE: Hiệu ứng chấm và xoá
| Mã | Commit | Là gì |
|---|---|---|
| MOVE-1 | `961cf80` | Thẻ bay với nhãn Good/Again; Delete là bóng ✕ có cánh thiên thần bay lên (V1) |
| MOVE-2 | `21fa119` | Toàn màn hình: hất phải/trái kèm dấu, Delete chém đôi |
| MOVE-3 | `0cb743b` | Dấu đặc, phủ màu, dừng một chút trước khi bay |
| MOVE-4 | `71aff22` | Nhát chém dày, viền đỏ, chậm hơn |
| MOVE-5 | `f4c55cc` | Good/Again nhanh hơn |
| MOVE-6 | `7ea384e` | Good/Again/Delete nhanh hơn nữa (khoảng 0,35 giây; Delete dưới 1 giây) |
| MOVE-7 | `71d9610` | Good/Again: dấu ✓/✕ nằm sẵn trên thẻ và bay cùng thẻ, không đóng dấu rồi mới vuốt |
| MOVE-8 | `d203440` | Sửa MOVE-7: dấu ✓/✕ hiện sẵn trên thẻ khi bay (trước đó bị trong suốt) |
| MOVE-9 | `a09ce83` | Theater dùng chung hiệu ứng chấm và xoá của mọi mode (trước có dấu nhỏ riêng và nền đen bị chém) |
| MOVE-10 | `71e0073` | Good/Again/chuyển: nền màu đậm hơn (38%) làm mờ nội dung dưới, viền màu đặc 6 px và bóng đổ cho tấm đang bay |
| MOVE-11 | `fbda3d8` | Bỏ viền màu quanh tấm đang bay, giữ nền đậm làm mờ và bóng đổ |
| MOVE-12 | `7667158` | Bật giảm chuyển động trong hệ thống thì mọi hiệu ứng (CSS và JS) đều bỏ, mọi thứ hiện ngay |
| MOVE-13 | `0a3f333` | Viền khi vuốt luôn bo ít nhất 12px (flashcard kiểu trơn trước đây vuông 0px) |
| MOVE-14 | `caa33dc` | Khi vuốt, thẻ hiện tại ẩn hẳn (trong suốt), không còn chữ điền chỗ trống/chữ lớn lọt ra chồng lên thẻ kế tiếp |
| MOVE-15 | `43c3e79` | Vuốt: phía sau để trống ở mọi chế độ, thẻ kế tiếp chỉ hiện khi vuốt xong (bỏ xem trước thẻ sau và xem trước trong task) |
| MOVE-16 | `c2f970e` | Điện thoại: chạm bất kỳ đâu trên trang học khi đang ở mặt trước là Show, mọi chế độ (kể cả pill giờ/▶, vùng câu Interpreter) |
| MOVE-17 | `7d5df65` | Bóng ma khi xoá đổi từ xám sang tông vàng (nền vàng nhạt, ✕ hổ phách) hợp với cánh vàng |
| MOVE-18 | `261f3e0` | Dọn tàn dư của thẻ ⏳ Waiting đã bỏ (lớp waiting trên bóng ma vuốt) |
| MOVE-19 | `f6de400` | Bóng ma xoá: nền vàng đặc, đậm hơn (không trong suốt), có màu riêng cho giao diện tối |
| MOVE-20 | `34e9196` | Bóng ma xoá cùng một màu vàng sáng ở cả giao diện sáng và tối (như xanh/đỏ của Good/Again) |
| MOVE-21 | `5723625` | Xoá ở mọi chỗ là chém đôi tại chỗ (vệt chém sáng viền đỏ, hai nửa rơi ra hai phía), bỏ hẳn cánh thiên thần; chém cả màn hình giữ nguyên |
| MOVE-22 | `94b95f8` | Xoá thiết kế lại: thanh kiếm thép quét ngang chém đôi chính món đó tại chỗ (bản sao thật, nền đặc), vệt chém mở ra ngay dưới mũi kiếm, hai nửa rơi ra rồi biến mất |
| MOVE-23 | `f37a373` | Xoá: kiếm katana mảnh lướt nhanh, vệt trắng mảnh loé rồi tắt (bỏ đường đỏ), hai nửa tách ngay sau đó |
| MOVE-24 | `ddf94a4` | Xoá như cắt giấy: bỏ vệt sáng (cả khi chém cả màn hình), hai mép tách ra theo đường cắt với bóng mờ nhẹ rồi rơi |
| MOVE-25 | `e35374b` | Kiếm xoá chém từ ngoài màn hình vào (bên phải sang trái), cầm xiên như nhát chém thật, chậm hơn; đường cắt giấy giữ nguyên |
| MOVE-26 | `c0aa48a` | Kiếm xoá lướt dọc theo đường cắt như chém trái cây, mỗi lần một hướng khác (xiên ngẫu nhiên tới 35°, từ trái hoặc phải), từ ngoài màn hình vào |
| MOVE-27 | `b0ffc09` | Xoá: đổi kiếm dài thành dao bếp ngắn (140 px); món bị xoá tách dần ngay sau mũi dao, đồng bộ với lưỡi |
| MOVE-28 | `4bf46d5` | Xoá: lưỡi hiện ngay tại chỗ chém, không bay từ ngoài màn hình; món dài dùng kiếm dài chém dài, món ngắn dùng dao ngắn chém ngắn |
| MOVE-29 | `6f9aa6a` | Xoá: thêm vũ khí, dài có katana, kiếm thẳng, đao cong; ngắn có dao bếp, dao găm, dao chặt; chọn ngẫu nhiên, không lặp lại liền |
| MOVE-30 | `a17e873` | Xoá: món bị cuộn khuất trong khung thì không chém tràn ra ngoài; lát cắt bị giới hạn trong khung cuộn; bỏ bóng ma xoá không còn dùng |
| MOVE-31 | `7fa83fa` | Task ghép nhiều mode: hiệu ứng chấm/xoá cả màn hình vẫn chạy khi task chuyển mode (thẻ → theater, thẻ → Vocabulary) thay vì biến mất; theater mở trong task đọc câu đầu ngay (không còn bị lệnh tắt tiếng của view cũ cắt), video chưa sẵn thì nút âm thanh hiện trạng thái chờ |
| MOVE-32 | `af82a42` | Phím: Delete/Backspace đến ngay sau phím khác (bộ gõ tiếng Việt khi bấm 2 lần) không còn xoá thẻ, mọi mode |
| MOVE-33 | `c2898b1` | 🆕 ⏳ ✅ numbers roll step by step to their new value, starting from the last value seen per lesson and mode |
| MOVE-34 | `bb9fb0f` | Lightning on focus delete: darkened sky, jagged bolt with branches, glowing crack, white flash, shake, then the split |
| MOVE-35 | `8de8602` | Delete/E/⌘C chỉ nhắm dòng dưới chuột khi chuột thật sự di chuyển tới; dòng trượt tới dưới chuột đứng yên (list theater tự cuộn, dòng dồn lên sau khi xoá) không bị xoá nhầm |
| MOVE-36 | `154b637` | Xoá (focus/theater): giấy rách thật — mép rách răng cưa có xơ giấy sáng, mỗi nửa có bóng, hai nửa tách ra trên nền tối rồi mới rơi; bỏ lớp tối phủ lên giấy |
| MOVE-37 | `1ffecc7` | Xoá bằng dao rõ là giấy: tờ giấy sau món bị xoá, mép cắt sáng có viền, vụn giấy rơi, hai nửa cong lật khi rơi |
| MOVE-38 | `8c78a5a` | Xoá bằng dao đậm chất giấy hơn: giấy có vân, mép cắt dày có sợi xơ, mưa vụn giấy, hai nửa bật ra rồi xoay lật khi rơi |
| MOVE-39 | `4680e6c` | Xoá dùng chung một kiểu ở mọi nơi như focus: 6 thiên tai ngẫu nhiên (sét, thiên thạch, tên lửa, mưa sao băng, laser, động đất) và 3 kiểu nứt (tách đôi, vỡ 3–5 mảnh, rách giấy có sợi); bỏ dao/kiếm cắt giấy |
| MOVE-40 | `c3f8da1` | Xoá nhẹ nhàng hơn: bỏ chớp trắng và nhấp nháy, nền chỉ tối nhẹ, vòng/tâm nổ/tia lửa nhỏ và nhạt; thiên thạch, tên lửa, mưa sao băng tới nhanh hơn (0,26–0,32 giây); sét, laser, động đất giữ tốc độ |
| MOVE-41 | `357f9f4` | Xoá: bỏ hết vồng sáng (vòng sóng, tâm nổ, quầng quanh sét/thiên thạch/laser/đường nứt), thay bằng vụn giấy nhỏ văng ra; màu dịu, nét mảnh |
| MOVE-42 | `d556dd1` | Xoá: hiệu ứng gói gọn đúng vùng xoá (xoá nhỏ không phủ cả màn hình), thêm cháy sém, khói, vòng bụi, mảnh cháy, vết nứt lan từ điểm trúng |
| MOVE-43 | `9258c33` | Xoá: thiên thạch thành khối đá xoay, mặt trước nóng đỏ, đuôi lửa lởm chởm; khói và bụi thành đám cuộn mép rách thay cho viên tròn |
| MOVE-44 | `26a93d8` | Delete: nguyên nhân trước, kết quả sau — giấy nguyên vẹn đến lúc sét/thiên thạch/tia laser chạm tới (sét vẽ từ trên xuống, động đất rung trước), rồi mới nứt |
| MOVE-45 | `7082165` | Phím tắt khi bật bộ gõ tiếng Việt (Telex/VNI): chữ bộ gõ đổi (á, đ, ư…) được hiểu là phím vừa bấm (s, d, w), không nhảy loạn thẻ, mọi mode |
| MOVE-46 | `cfd76bb` | Phím tắt: chỉ chữ có dấu riêng của tiếng Việt mới bị coi là bộ gõ (é của bàn phím Pháp không bị đổi thành S); dọn biến và dòng code thừa |
| MOVE-47 | `f915b1e` | Xoá bài: thư mục ở sidebar loé sáng, co lại rồi nổ tung thành tia lửa với vòng sóng, đồng thời toàn bộ nội dung bài bên phải tan thành bụi; thêm bài (＋ New lesson, YouTube, mở file): bài mới bật ra kèm chớp sáng, vòng sóng và mưa tia sáng |
| MOVE-48 | `90415ae` | Hiệu ứng xoá/thêm bài bỏ vòng sóng vàng, thay bằng mảnh vỡ xoay tròn cùng tia lửa |
| MOVE-49 | `5e6c45b` | Tạo bài mới (＋, YouTube, mở file) có hiệu ứng cả bên phải: nội dung bài bật lên kèm chớp sáng và pháo tia lửa từ tên bài, như khi xoá |
| MOVE-50 | `6c146c7` | Hiệu ứng bài mới chỉ nổ khi bài thật sự có thẻ/từ (không nổ khi mới bấm ＋); nội dung bên phải chỉ chớp sáng, không trồi từ dưới lên |
| MOVE-51 | `7bab499` | Xoá bài: trang bài vỡ bằng thảm họa ngẫu nhiên như xoá thẻ, không mờ dần nữa; bỏ code hiệu ứng mờ cũ |
| MOVE-52 | `3e14e52` | Xoá bài: trang vỡ là tờ giấy bo góc 24 px; thứ nhỏ nằm ở góc (quả bom 💣) bỏ khỏi bản vỡ |
| MOVE-53 | `8f1af96` | Delete tear: what is shown, real background, rounded, no paper texture |
| MOVE-54 | `9265dc7` | Delete tear: exactly the area shown, no frame around a card |
| MOVE-55 | `01c2998` | List delete of a word's last card tears the whole word |
| MOVE-56 | `eb847d0` | Delete tear keeps the exact look: backdrop composited from real colours, no margin or sheet, no drop shadow |
| MOVE-57 | `10468ec` | Back keeps the scroll position |

Hàm chính: `swipe`, `ghostFor`, `angelFly`, `cutLayer`, `playCut`.

### RING: Vòng âm thanh trên nút
| Mã | Commit | Là gì |
|---|---|---|
| RING-1 | `961cf80` | Vòng rút dần (V1) |
| RING-2 | `78e6a57` | Vòng đầy dần từ giữa cạnh trên |
| RING-3 | `47a9a4e` | Rút dần như V1 nhưng trượt mượt |
| RING-4 | `ea6c79f` | Vòng mới tạo thì đầy ngay, không chạy ngược |
| RING-5 | `0ab30de` | Bỏ tia sét giật khi chờ tiếng ở mọi mode |
| RING-6 | `91ea79a` | Giọng đọc (TTS) cũng có vòng viền, chạy theo từng chữ được đọc (sự kiện boundary), thanh chạy thẻ nghe cũng vậy |
| RING-7 | `1901f9a` | Ưu tiên: thanh chạy dưới cảnh (thẻ nghe) > mốc giờ của câu > nút loa trên cùng; chỉ một dấu tiến độ một lúc |
| RING-8 | `5b0a629` | Flashcard: vòng chạy trên pill của từng câu thay vì nút loa trên cùng |
| RING-9 | `199b7d3` | Lessons: câu không video có pill ▶/⏸ ở ☰ Full và tờ Speaking, vòng chạy trên pill |
| RING-10 | `71d9610` | Pill ▶/giờ căn giữa dòng đầu của câu (Speaking, ☰ Full) |
| RING-11 | `bba0a99` | Vòng chạy trên nút sound của theater và nút 🔊 trong Dictionary; không vẽ vòng lên mặt thẻ đang ẩn |
| RING-12 | `e44ef17` | Trả lại tia sét giật khi chờ tiếng (như trước RING-5), thêm cho nút sound theater, pill ▶ và 🔊 Dictionary |
| RING-13 | `43e7be1` | Tia sét chỉ khi chờ tiếng lần đầu sau khi mở app; tiếng đã phát một lần thì các lần chờ sau không giật |
| RING-14 | `4346d3a` | Mặt trước Podcast đọc bằng giọng máy: nút 🔊 hiện ⏸ đồng bộ với thanh chạy |
| RING-15 | `b211816` | Giọng đọc im lặng 3 giây (giọng online chưa tải, hay gặp ở thẻ đầu) thì đọc lại bằng giọng có sẵn trong máy; vẫn im thì dừng, không treo nút |
| RING-16 | `18ffeb4` | Bài YouTube: giọng đọc tiếp từ mặt trước sau Show thì vòng nằm trên nhãn giờ của câu, không nhảy lên nút 🔊 trên cùng; nút 🔊 giống nhau ở hai mặt |
| RING-17 | `80acc97` | Nút 🔊/YouTube trên cùng luôn có vòng khi đang phát (cả hai mặt, Lessons và Vocabulary); Show khi mặt trước chưa đọc xong: đọc nốt rồi phát mặt sau |
| RING-18 | `eb18bd5` | Vòng nút trên cùng vẽ lại ngay khi nút vừa bật, không chờ nhịp sau |
| RING-19 | `dcbca15` | Nhãn giờ của câu trên mặt sau chờ cùng nút trên cùng khi clip đang tải (sau Show), rồi chạy vòng khi phát |
| RING-20 | `354c04c` | Điện giật trên nút âm thanh giữ tới khi tiếng thật sự phát (bỏ hẹn giờ 6–8 giây); giọng đọc bị trình duyệt nuốt thì thử lại mỗi 3 giây, xen kẽ giọng khác, tới khi phát được; video theater chưa chạy thì nhắc phát lại mỗi 0,6 giây |
| RING-21 | `3585ec5` | Đọc to chạy được ở mọi trình duyệt: giọng online của Google chỉ dùng trên Chrome, của Microsoft chỉ trên Edge (Cốc Cốc, Brave… dùng giọng có sẵn của máy); giọng lỗi một lần thì không chọn lại; thiếu giọng cho ngôn ngữ thì báo một lần |
| RING-22 | `479cbeb` | Giọng online (Youdao/Google) đọc thay khi giọng trình duyệt lỗi, im hoặc kết thúc ngay (Cốc Cốc); công tắc ⚙️ Online voice |
| RING-23 | `7d6e9ba` | Video bài mới (chuyển bài, task) còn đang tải: nút âm thanh và pill của câu hiện tia sét chờ, video sẵn sàng thì phát đúng câu đã bấm (trước phát cả bài); bấm lại để huỷ; nếu YouTube không báo CUED thì 5 giây sau vẫn phát; theater mở khi API YouTube chưa tải thì tạo player khi tải xong |
| RING-24 | `90415ae` | Điện thoại/iPad: chạm lần đầu mở khoá âm thanh (giọng máy và trình phát giọng online dùng lại một phần tử đã mở khoá) để câu, thẻ, từ sau tự phát; tiếng bị trình duyệt chặn thì chờ (tia sét) và phát ở lần chạm kế tiếp thay vì bỏ; theater: chạm bất kỳ đâu cũng đẩy video đang chờ phát |
| RING-25 | `64f4271` | iPhone/iPad (Safari, Cốc Cốc, Chrome iOS): mở khoá giọng đọc và trình phát ở cả touchend lẫn click (iOS không tính pointerup), câu mồi có chữ thật thay vì khoảng trắng, chỉ coi là mở khoá khi giọng thật sự chạy; mỗi lần chạm còn đẩy video đang chờ phát (theater, thẻ video) |
| RING-26 | `602e70f` | Tia điện quanh nút khi chờ âm thanh vẽ bằng 3 nét cố định, mỗi nhịp chỉ đổi đường vẽ thay vì chèn lại cả hình: bớt tính lại style và script mỗi lần chấm (điện thoại nhẹ hơn khoảng 20%) |
| RING-27 | `d8030b1` | Điện giật khi chờ tiếng: mỗi mode được giật ở lần phát đầu tiên của mode đó (YouTube, Interpreter, flashcards, Speaking, Vocabulary…), không chỉ một lần sau khi mở app |
| RING-28 | `688125c` | Đọc theo cờ của thẻ: Q và A là một, chữ nước ngoài chèn vào đọc bằng giọng của cờ (ngọng nhẹ) thay vì bỏ qua; giọng online: chữ Hàn/Nhật/Trung/Pháp lẫn chữ Latin dùng Google thay Youdao (Youdao đọc tiếng Anh, bỏ phần Hàn); thoát hay xong Speaking (và mọi chỗ gọi tắt tiếng) dừng hẳn giọng, giọng online và vòng lặp |

Hàm chính: `paintRing`, `dropRing`, `setDash`.

### LOOKUP: Từ đã có trong câu
| Mã | Commit | Là gì |
|---|---|---|
| LOOKUP-1 | `961cf80` | Tô nền (V1) |
| LOOKUP-2 | `51f8b07` | Chỉ tô màu chữ: xanh lá cho từ của thẻ khác, tím cho từ của thẻ này |
| LOOKUP-3 | `16a2b79` | Xanh lá đậm hơn và xanh dương, không tím |
| LOOKUP-4 | `3921081` | Rê chuột lên lookup không còn gạch chân |
| LOOKUP-5 | `b921742` | Popup từ chỉ hiện dòng notes của đúng từ đó; pinyin chỉ hiện khi rê đúng vào từ |
| LOOKUP-6 | `adf7c9a` | Từ đã có được tô ở mọi lần xuất hiện trong câu (cùng màu); bấm từ màu mở popup từ (cụm mở ô A: B), không mở ô sửa thẻ |
| LOOKUP-7 | `c9a7c3f` | Ô sửa thẻ: từ đã có cùng màu như bên ngoài (hết nền vàng do lớp tô dòng Q), rê hiện nghĩa, bấm mở popup từ; tạo từ bằng bôi đen + Shift |
| LOOKUP-8 | `71c9e83` | Từ tô màu không bị cắt chữ: dải bo được tính lại khi font của thẻ tải xong, đo lệch thì bỏ mặt nạ |
| LOOKUP-9 | `003965a` | Popup câu dài: tiêu đề nhỏ trải hết bề ngang, loa + Add một hàng dưới, nghĩa giữ một câu (không tách theo dấu phẩy, cả tooltip) |
| LOOKUP-10 | `8602c89` | Popup câu dài: loa và ＋ thu gọn, nằm cùng dòng đầu bên phải, chữ chảy quanh |
| LOOKUP-11 | `526e75b` | Popup đều 4 lề (Notes không thò ra ngoài lề chữ), dấu ＋ là icon căn giữa |
| LOOKUP-12 | `9a54d6a` | Popup từ: đang tải nghĩa thì hiện Translating… như extension (bỏ thanh xám chờ) |
| LOOKUP-13 | `0091022` | Rule chung: từ đã có = mọi bài cùng ngôn ngữ (tô màu, popup); khác ngôn ngữ không tính |
| LOOKUP-14 | `673d6cc` | Ô sửa từ tô màu mọi từ của bạn trong câu, rê chuột hiện nghĩa, click mở popup |
| LOOKUP-15 | `0ce61a7` | Chữ phụ trong popup từ (Add, Save, In your words, NOUN, Notes) dùng font pixel; lọc ngôn ngữ chỉ giữa Trung/Nhật/Hàn |
| LOOKUP-16 | `de572ec` | Popup, ô sửa từ, flashcard, list từ đều hiện mỗi nghĩa một dòng |
| LOOKUP-17 | `c0caa7e` | Lề đồng bộ popup và ô sửa: khung 16px quanh thẻ, Save cách 16px, Notes 8/12px, loa canh giữa dòng đầu |
| LOOKUP-18 | `2e19088` | Một thiết kế duy nhất cho popup và mọi ô sửa (cỡ chữ, thứ tự, màu như popup); Notes xuống dưới cùng |
| LOOKUP-19 | `0b06da0` | Ô sửa bỏ viền thẻ bên trong (khung là thẻ); In your words thành dấu ✓ tròn nhỏ; popup lề 16px cả trên điện thoại |
| LOOKUP-20 | `e8979d4` | Nhãn từ loại (noun, adj, adv…) viết thường |
| LOOKUP-21 | `8d03895` | Ô sửa cạnh từ điển cao vừa nội dung: lề 16px đều quanh nội dung và Save, tối thiểu 360px, căn giữa khi ngắn |
| LOOKUP-22 | `e9da0fd` | Trang từ điển cách mép khung 16px trên, trái, dưới và cách nội dung 16px; ô ＋ thêm thẻ/từ dùng chung thẻ của popup |
| LOOKUP-23 | `60ef5d9` | Ô sửa cạnh từ điển trở lại cỡ đầy đủ như trước (900×640, nhỏ hơn khi màn hình nhỏ); nội dung căn giữa, trên dưới bằng nhau |
| LOOKUP-24 | `14ab296` | Nội dung ô sửa cạnh từ điển nằm sát trên như trước (không căn giữa), thẳng hàng với mép trên trang từ điển |
| LOOKUP-25 | `812fbee` | Trả khung ô sửa cạnh từ điển về đúng như trước LOOKUP-21: từ điển sát mép trái, khung cỡ đầy đủ, nội dung sát trên |
| LOOKUP-26 | `c7979be` | Popup và mọi ô sửa: trừ dòng chính, mọi chữ (chip, từ loại, câu, pinyin, Notes) cùng cỡ bản dịch 18px/26px |
| LOOKUP-27 | `83738fe` | Ô sửa (Lessons, Vocabulary) và popup tra từ: một khoảng 10px giữa mọi phần (dòng chính, câu, Notes, Save, ô nét chữ) |
| LOOKUP-28 | `0fc66d7` | Ô sửa: bản dịch cách dòng chính 10px (Lessons và Vocabulary), như popup tra từ |
| LOOKUP-29 | `d96bfb8` | Popup tra từ: các câu ví dụ cũng cách nhau 10px như mọi phần khác |
| LOOKUP-30 | `d4ba644` | Cân theo mắt: khoảng 12px tính từ đỉnh chữ hoa tới chân chữ; mỗi nghĩa một dòng riêng cách nhau 12px (popup, ô sửa Lessons và Vocabulary) |
| LOOKUP-31 | `6bb600d` | Popup tra từ: nhãn cấp độ, 🔊 và Add dồn về góc phải như ô sửa; nút không đẩy dòng nghĩa xuống, từ → nghĩa cách 12px |
| LOOKUP-32 | `54fcb75` | Khoảng chung trong popup tra từ và ô sửa tăng 12px → 15px (đỡ dính) |
| LOOKUP-33 | `58fda29` | Ô sửa Vocabulary: các hàng chip/định nghĩa cách nhau 15px như popup |
| LOOKUP-34 | `e482e32` | Chốt khoảng chung 16px (12 + 4) trong popup tra từ và ô sửa |
| LOOKUP-35 | `351fec2` | Ô sửa: nút Save sát Notes hơn (16px → 12px) |
| LOOKUP-36 | `0752a2c` | Ô sửa: Save cách Notes 13px |
| LOOKUP-37 | `68e4edf` | Notes trong popup và ô sửa: vạch dọc bên trái thay cho hộp xám |
| LOOKUP-38 | `147e4a7` | Điện thoại: bấm từ tô màu mở popup đầy đủ như PC (không còn chỉ đọc); ☰ Full bấm một lần là tra từ (vẫn chọn dòng), bấm đúp mở ô sửa |
| LOOKUP-39 | `19e0834` | Điện thoại: chữ chọn được như PC; chọn cụm chữ hiện nút 字 thay phím Shift (☰ Full, Speaking, theater, flashcard, ô sửa, sách) |
| LOOKUP-40 | `b86717d` | Popup từ: bấm ✓ để xoá từ vừa tạo; Notes không lặp câu đã lưu kèm từ; câu xếp theo thứ tự trên thẻ; ✕ thoát focus nằm dưới popup như nút thanh công cụ |
| LOOKUP-41 | `0a3f333` | Âm thanh không tranh nhau: bấm 🔊 của từ dừng hẳn video/đọc câu/vòng lặp; phát dòng/thẻ thì dừng tiếng từ |
| LOOKUP-42 | `021ef97` | Ô sửa: câu hỏi luôn mực tối 20px (cả khi nhiều dòng hoặc chưa có đáp án), đáp án xanh 18px; Save giữ nguyên câu hỏi nhiều dòng (trước bị dồn sang đáp án) |
| LOOKUP-43 | `314b43a` | Chữ thường: Q màu bài học đậm như Speaking, A mực thường, A và Notes nhỏ hơn Q 2px (ô sửa, ☰ Full, Speaking, danh sách Vocabulary); chữ to giữ nguyên |
| LOOKUP-44 | `d0bcaf6` | Ô sửa: thẻ không có đáp án giữ mực thường, không đậm (như ☰ Full) |
| LOOKUP-45 | `c76a7b8` | Câu hỏi không in đậm ở mọi chỗ chữ thường (ô sửa, ☰ Full, Speaking, danh sách Vocabulary), vẫn màu bài |
| LOOKUP-46 | `5d6d19a` | Rà soát cuối: bỏ hàm popup chỉ đọc cũ trên điện thoại (không còn dùng) |
| LOOKUP-47 | `64c5412` | Từ vàng và chữ to trên flashcard cũng mở popup (trước bấm mở ô sửa hoặc không gì); điện thoại: chạm vào câu luôn nhận (iOS), bỏ trễ chạm |
| LOOKUP-48 | `cce649b` | Từ xanh dương/xanh lá như mọi từ: hover hiện nghĩa, bấm/chạm mở popup (cả điện thoại, cả flashcard), nghĩa lấy từ thẻ đã giải nghĩa |
| LOOKUP-49 | `5332f80` | Popup/ô sửa từ: hàng chip 🔍 các nghĩa bạn đã viết cho từ đó ở thẻ khác |
| LOOKUP-50 | `dd997de` | Rà soát: mọi từ màu mở popup từ (bỏ hẳn khung tối cũ và mã/CSS của nó), bỏ hàm thừa |
| LOOKUP-51 | `39b560a` | Xoá/sửa từ trong popup không làm nhảy thẻ đang học; ✓ trên chính từ đang học = Delete (chém màn hình) |
| LOOKUP-52 | `ea237a8` | Từ xanh không còn bị cắt mất nửa chữ: bỏ hẳn lớp mặt nạ đo theo phông (đo sai với phông khác), bỏ luôn bộ theo dõi DOM của nó |
| LOOKUP-53 | `059836e` | Extension 1.6.23: trỏ vào từ đã có trên trang web hiện con trỏ kính lúp và thẻ giống popup của app (từ 28px, 🔊, nghĩa xanh, câu của bạn tô vàng, tên bài), sáng/tối theo trang |
| LOOKUP-54 | `20e975d` | Extension 1.6.24: thẻ từ điển đầy đủ (cấp độ, UK/US IPA + tiếng thật, định nghĩa theo loại từ, ví dụ có dịch, Notes, nguồn); thẻ chọn từ mới cũng có, bấm định nghĩa thành nghĩa; thẻ không che chữ; nút cập nhật nằm dưới chữ |
| LOOKUP-55 | `0d90df5` | Extension 1.6.25: nhiều từ điển (Anh 8, Trung 3, Nhật 2, Hàn 2) có hàng tên để chuyển; đề mục cho từng nghĩa |
| LOOKUP-56 | `50d35a8` | 🌐 Web: chip cạnh 📚 mở trang liệt kê các trang đã đọc (tiêu đề, trang, ngày, số từ, 🆕 ⏳, ↗), bấm mở danh sách từ; ô định nghĩa thoáng hơn (8px 12px) ở app và extension 1.6.26 |
| LOOKUP-57 | `f949400` | Phần đầu mặt sau flashcard (từ và nghĩa) không còn tra từ khi trỏ/chạm |
| LOOKUP-58 | `3c72694` | Bỏ 🌐 Web riêng: các trang đọc nằm ở khối 🌐 From the web trong trang từng ngôn ngữ; extension 1.6.27 bỏ ô chọn bài, thẻ to hơn; nhóm adj/adv cách 6px |
| LOOKUP-59 | `9f6f9b5` | Nhãn loại từ (verb…) ngang dòng đầu của ô định nghĩa, ở app và extension 1.6.28 |
| LOOKUP-60 | `d710e9b` | Extension 1.6.32: thẻ trỏ từ cách đều 16px theo chữ thật (text-box trim) như popup app, cả dòng tên bài |
| LOOKUP-61 | `c329f4b` | Ô định nghĩa rộng bằng nhau (cả cột) ở popup app và extension 1.6.33 |
| LOOKUP-62 | `d2ce6fa` | Extension 1.6.34: thẻ thêm từ không còn co nhỏ khi từ điển tải về (chuyển sang phía rộng, hoặc phủ lên chữ và cao bằng cửa sổ); rộng 460px |
| LOOKUP-63 | `7834dc6` | 🌐 From the web lên trên Waiting for you trong trang ngôn ngữ |
| LOOKUP-64 | `b40f9a5` | Sửa nghĩa trong ô tra từ: nút 🔊 và Save luôn cùng hàng với từ, từ dài tự xuống dòng |
| LOOKUP-65 | `d7a9ff2` | Extension 1.6.35: mỗi định nghĩa giữ ví dụ đi kèm trong từ điển; bộ nhớ từ điển mới (dictCache4) |
| LOOKUP-66 | `c063728` | Extension 1.6.36: bỏ hàng IPA/US-UK (đã có 🔊 riêng); cấp độ (A1…) lên hàng trên cùng của thẻ thêm từ |
| LOOKUP-67 | `d12cf27` | Nhãn từ loại (verb, noun…) nằm giữa thanh định nghĩa đầu tiên, trong app và extension 1.6.37 |
| LOOKUP-68 | `2087f7f` | Extension 1.6.38: sẵn sàng cho Edge Add-ons (gói store/Extension-store.zip, privacy.html, ảnh, mô tả, workflow tự đẩy bản mới); bản cài từ cửa hàng không hiện banner cập nhật |
| LOOKUP-69 | `2b0a0c0` | Nhãn từ loại: định nghĩa đầu 1 dòng thì nằm giữa, nhiều dòng thì ngang viền trên (app và extension 1.6.39) |
| LOOKUP-70 | `bdd6ca3` | Extension 1.6.40: thu thập câu (Alt + click từng câu, Collect all cả trang), khung xem trước góc trang; câu thành thẻ trong bài mang tên trang |
| LOOKUP-71 | `0ac2e05` | Extension 1.6.41: thu thập chỉ câu chứa từ đã có; mỗi câu thành thẻ ví dụ của từ đó (không thành thẻ Lessons), giữ lại khi tra từ điển lại |
| LOOKUP-72 | `ed6dcc1` | Extension 1.6.42: bỏ Alt+click và dòng hướng dẫn, ✕ không nhảy về đầu danh sách, popup cách đều 16px, nút Collect hiện tên trang |
| LOOKUP-73 | `816ae8d` | Extension 1.6.43: Collect lấy mọi dòng của trang; Paste into wikiPhidia đưa vào ô Paste here! ở trang Add (bài theo tên trang) để xem trước và Import như dán tay; bỏ thẻ ví dụ từ web |
| LOOKUP-74 | `ef3d7d8` | Sửa lỗi của LOOKUP-73: thêm từ từ extension vào app chạy lại |
| LOOKUP-75 | `dc637f5` | Extension 1.6.44: Make cards from this page — cụm + nghĩa thành thẻ từ, câu chứa từ đã có thành thẻ từ đó trong câu (kèm bản dịch); xem trước trong khung, Add là xong |
| LOOKUP-76 | `5df367e` | Extension 1.6.45: sửa được từ, nghĩa, câu, bản dịch của từng thẻ trong khung New cards trước khi Add |
| LOOKUP-77 | `32ae248` | Extension 1.6.46: khung thẻ mới bỏ tiêu đề, thẻ cách nhau bằng đường kẻ, nút ✕ ▾ Read again Add N cards ở đáy, cân đối |
| LOOKUP-78 | `d38b8fa` | Extension 1.6.47: khung thẻ mới lề đều 16px mọi phía (thẻ đầu không sát viền trên) |
| LOOKUP-79 | `dca64e7` | Extension 1.6.48: Read again thành nút ↻ cạnh ✕ ▾, cùng một việc với nút Make cards của popup |
| LOOKUP-80 | `386bcf0` | Extension 1.6.49: bỏ nút ▾ thu gọn; thẻ chưa thêm hiện lại khi tạo thẻ lần sau trên trang đó |
| LOOKUP-81 | `4b67849` | Extension 1.6.51: bỏ viền khi rê chuột trên ô sửa của khung thẻ mới |
| LOOKUP-82 | `08a1f6a` | Extension 1.6.52: cho phép tải Tatoeba và Datamuse cho app |
| LOOKUP-83 | `785d552` | Rê chuột trong ☰ List chỉ hiện phiên âm của từ hoặc câu đang rê, không phải cả khung |
| LOOKUP-84 | `5503758` | Extension 1.6.53: bỏ CSS lẫn trong định nghĩa Wiktionary |
| LOOKUP-85 | `82c9c96` | Họ từ, từ đồng/trái nghĩa ở mặt sau tra được như mọi câu: ngôn ngữ đoán theo chính khối chữ, không theo cả thẻ |
| LOOKUP-86 | `089a9d8` | Popup từ bên Vocabulary không còn ô Notes |
| LOOKUP-87 | `0d05a09` | Popup tra từ: chữ cách mép trên 17px như popup sửa (trước 24px), nút vẫn giữa dòng |
| LOOKUP-88 | `1e51275` | Popup tra từ và popup sửa: từ chính cách nghĩa 17px (17/17) |
| LOOKUP-89 | `9121634` | Popup từ: mỗi câu ví dụ nằm trong ô nền nhạt (12px trong, bo 12, cách 8), đáy popup không còn sát chữ |
| LOOKUP-90 | `832f81c` | Ô câu ví dụ trong popup: nền xanh xám rõ hơn |
| LOOKUP-91 | `68530e5` | Editor của từ: pill nghĩa của máy dịch theo từ loại để chọn/bỏ nghĩa; ô nghĩa tự gõ có placeholder kính lúp |
| LOOKUP-92 | `88e0db7` | Editor: bản dịch câu dùng font pixel VT323 có đủ dấu tiếng Việt (22px) |
| LOOKUP-93 | `f011ad2` | Extension 1.6.58: trỏ hoặc chọn từ chỉ hiện bong bóng nghĩa nhỏ (nền trắng, mũi tên, chấm xanh); thẻ thêm từ đầy đủ lại (từ điển, định nghĩa, ví dụ có ＋ nhặt câu) |
| LOOKUP-94 | `1a57c5e` | Extension 1.6.59: bong bóng nghĩa bỏ chấm xanh trang trí |
| LOOKUP-95 | `df50850` | Extension 1.6.60: trả lại 2 nút 字 / ⚡ (hiện nút hay mở thẻ ngay) ở đầu popup |
| LOOKUP-96 | `131bdb4` | Extension 1.6.61: bảng gom câu tự hiện ở góc phải dưới khi trang có câu làm thẻ được; câu đã gửi/bỏ không hiện lại |
| LOOKUP-97 | `2042899` | Extension 1.6.62: bong bóng nghĩa ngược màu nền (trang sáng → bong bóng tối), đồng bộ với app |
| LOOKUP-98 | `f481e11` | Popup và editor của từ: mỗi từ một nghĩa, bấm pill là thay nghĩa; nhấn đúp pill để sửa ngay trên pill (con trỏ chữ, không khung); hàng kính lúp có cả nghĩa gốc |
| LOOKUP-99 | `ac7077e` | Con trỏ chữ trong ô trống có placeholder: cao hơn chữ một chút, căn giữa theo chữ, như con trỏ thường |
| LOOKUP-100 | `fe36fde` | Ô kính lúp trước nghĩa của bạn gọn như ô noun/verb (không rộng thênh thang) |
| LOOKUP-101 | `0342e3f` | Mọi ô có placeholder: xoá chữ hay gõ lại không làm xê dịch dòng trên dưới (placeholder một dòng, cắt theo cạnh ô; đo theo chữ của ô) |
| LOOKUP-102 | `f30087a` | Popup từ: đang gõ thì không vẽ lại (không mất con trỏ); extension 1.6.66: khoảng cách các phần đều 16px, thẻ không nhảy khi đang gõ |
| LOOKUP-103 | `44bdef9` | Pill cấp độ (B1, TOPIK…) và nhãn từ loại (noun, verb) căn giữa đúng theo chữ |
| LOOKUP-104 | `12808f6` | Mỗi nghĩa chỉ hiện một chip trong popup và ô sửa (nghĩa của bạn và của từ điển không lặp lại) |
| LOOKUP-105 | `f82ce36` | Tooltip rê chuột: pinyin trên, nghĩa dưới, không còn nháy/trống; pinyin màu cam câu hỏi (không trùng màu nghĩa); popup luôn có pinyin chữ Hán; nghĩa đang dùng không lặp lại thành chip; extension 1.6.68 có pinyin |
| LOOKUP-106 | `9889217` | Ô sửa câu video: bản dịch 18/28 như câu trả lời (trước bị to hơn câu), khoảng cách câu → dịch → Notes → Save đều |
| LOOKUP-107 | `319ed51` | Chip nghĩa cân đối: nhãn từ loại và chip cùng cao 32px, nhãn cùng rộng nên các hàng chip thẳng cột, cách nghĩa 16px; tooltip pinyin–nghĩa cách đều như lề |
| LOOKUP-108 | `d93b75d` | Hàng 🔍: mỗi thẻ một pill chứa đủ các nghĩa (xuống dòng trong cùng pill); pill của từ đang sửa giữ lại và đồng bộ theo nghĩa ở trên khi gõ; sửa pill có Shift+Return xuống dòng, Return không còn đóng popup |
| LOOKUP-109 | `c1f3c02` | Hàng 🔍 chỉ hiện nghĩa khác với nghĩa đang có ở trên; pill trùng thì ẩn (vẫn gom nhiều nghĩa một pill, Shift+Return khi sửa pill) |
| LOOKUP-110 | `9f4ef70` | Nghĩa thành hàng 🔍: mỗi nghĩa một pill có X để xoá, bấm chữ để sửa; bấm 🔍 mới hiện ô Type the meaning; bấm pill từ loại là thêm vào 🔍 (popup từ và ô sửa từ Vocabulary) |
| LOOKUP-111 | `8336ade` | Ô Type the meaning nằm ngay sau 🔍, trước các pill; không co lại giữa lúc bấm X (tránh bấm trượt) |
| LOOKUP-112 | `7806c0a` | Ô Type the meaning có dáng như pill: cao 32px, lề trái phải 12px, bo tròn 16px, viền nét đứt, viền liền khi đang gõ |
| LOOKUP-113 | `1e4b055` | Ô Type the meaning về chữ thường không viền (Return mới thành pill), cách 🔍 và pill kế bên đều 12px |
| LOOKUP-114 | `155a84f` | Ô Type the meaning: chữ thẳng hàng với chữ trong pill (lề 12px, viền trong suốt, cao 32px); bỏ chấm xanh lạ phía trên chữ gợi ý |
| LOOKUP-115 | `ff7cdf9` | 🔍 về cỡ nhỏ (không kéo rộng theo nhãn từ loại dài nhất); khi gõ, ô Type the meaning chiếm dòng trên, các pill xuống dòng 2; khoảng 🔍 → chữ bằng khoảng nhãn → chữ trong pill ở hàng dưới |
| LOOKUP-116 | `e914b6e` | Chữ Type the meaning cách 🔍 8px (bằng khoảng nhãn → pill), thẳng mép với các pill dòng dưới |
| LOOKUP-117 | `915ba1b` | Extension 1.6.73: chạy cả trên các trang GitHub Pages khác của bạn (sách In the Chair); chỉ tránh trang wikiPhidia |
| LOOKUP-118 | `9c34d26` | Extension 1.6.74: thẻ từ cách đều đo theo chữ (từ, pinyin, nghĩa, tab từ điển, câu), nút ✕ thẳng mép phải, ＋ ngang dòng đầu câu; từ vừa tạo trên trang tô xanh như từ trong app, không còn xám |
| LOOKUP-119 | `8f78f0a` | Extension 1.6.75: thẻ từ cân đều toàn bộ, đo theo nét chữ: viền 20px bốn phía, từ → pinyin 10px, mọi phần khác cách nhau 16px (nghĩa, tab, ô từ điển, câu, nút ＋, nguồn, Add); biểu tượng ngang giữa chữ |
| LOOKUP-120 | `0a3eead` | Extension 1.6.76: pinyin cách từ 16px như mọi phần khác, cả thẻ một khoảng duy nhất |
| LOOKUP-121 | `8a52c7c` | Bong bóng nghĩa (app + extension 1.6.77) cân đều theo nét chữ: trên, dưới, hai bên và pinyin → nghĩa cùng khoảng 13px (tính cả dấu và đuôi chữ) |
| LOOKUP-122 | `c6f8bc0` | Trả bong bóng nghĩa của app về như cũ; extension 1.6.78 làm bong bóng giống hệt app (pinyin và nghĩa hai khối riêng, cách 12px, khoảng quanh chữ 12px) |
| LOOKUP-123 | `6ba7d6f` | Translating…: ba chấm hiện lần lượt từng chấm, lặp lại, ở mọi chỗ trong app và extension 1.6.79 (chữ giữ nguyên) |
| LOOKUP-124 | `32e767c` | Translating…: ba chấm luôn có sẵn nhưng mờ, sáng lần lượt từng chấm (app + extension 1.6.80) |
| LOOKUP-125 | `1539444` | Translating…: ba chấm mờ đầy dần (1, 2, 3 chấm đậm) rồi lặp lại (app + extension 1.6.81) |
| LOOKUP-126 | `03aea46` | Extension 1.6.82: bong bóng nghĩa khi đang dịch cũng dùng ba chấm mờ đầy dần |
| LOOKUP-127 | `4ca9ba7` | Mọi ô dịch trống (Translation…, Translating…) đều có ba chấm mờ đầy dần, cả khi đang gõ; extension 1.6.84: thẻ tìm được trên trang chỉ hiện nút 字 N cards ở góc, bấm mới mở hộp, ⌄ để gập lại |
| LOOKUP-128 | `1da5c55` | Extension 1.6.85: bấm vào khoảng trống ở chân hộp thẻ là gập lại thành nút, bỏ mũi tên ⌄ |
| LOOKUP-129 | `d336cf7` | Dán (hoặc kéo thả) vào mọi ô chỉ lấy chữ thường: không in đậm, màu, font hay hình (popup sửa từ, ô câu hỏi/trả lời, mọi ô khác), dán xong thấy sao thì mở lại y vậy |
| LOOKUP-130 | `354c04c` | Sửa lại LOOKUP-129: ô câu hỏi/trả lời dán vẫn giữ định dạng như trước; các ô còn lại chữ dán vào mang đúng kiểu sẵn có của ô, không mang định dạng hay hình từ ngoài |
| LOOKUP-131 | `d6a4295` | Từ gửi từ sách In the Chair: dòng pinyin dính vào câu (dì yī cì zī xún第一次咨询) được bỏ đi khi nhận và khi hiển thị các từ đã nhận; câu và bản dịch tách thành dòng riêng |
| LOOKUP-132 | `3edb09d` | Dòng trong notes (hoặc lấy từ trang web) chỉ được coi là bản dịch câu khi dài tương xứng với câu; nghĩa của một từ ("linh hoạt") không còn hiện dưới câu dài như bản dịch, dùng bản dịch máy thay; extension 1.6.87 ghép bản dịch trên trang cũng theo luật này |
| LOOKUP-133 | `4e60b36` | Gõ nghĩa mới trong ô 🔍 rồi Enter là thêm và lưu luôn (thêm từ hoặc lưu nghĩa), không còn thành pill rồi phải bấm Add/Save; cả popup tra từ và ô sửa từ Vocabulary |
| LOOKUP-134 | `d42e5e4` | Statistics: nhãn 字 (từ của Vocabulary) không còn hiện pinyin khi trỏ vào |
| LOOKUP-135 | `6e12b9b` | Bỏ nút Save khi sửa thẻ/từ đã có (editor, popup từ); chỉ còn ở tạo mới; vẫn lưu khi bấm ra ngoài hoặc Return |
| LOOKUP-136 | `caefc59` | Word popup and Vocabulary's word editor share one layout: pinyin under the word, the clicked sentence (small pinyin above, translation under), stroke order last |
| LOOKUP-137 | `a5dfe70` | Vocab popup: same dictionary groups (fetched on open), reading 16px under the word, sentence pinyin line spacing, translation 16/24 |
| LOOKUP-138 | `5e80bd4` | Vocab card notes (lines under the word in the sentence's Notes) editable/clearable on the card, saved to the Lessons notes |
| LOOKUP-139 | `2bdfdb0` | Vocabulary có lại Notes: popup từ và editor từ có ô Notes giống Lessons (thanh trái 4px), lưu vào Notes của câu dưới từ đó |
| LOOKUP-140 | `6b4168a` | Thẻ Vocabulary không còn đem số giờ (0:00) và dòng pinyin đi tra như từ (trước đó tra nhầm "00Line", "xué") |
| LOOKUP-141 | `425b33c` | Ô Translation trống (lúc bản dịch tới khi đang gõ, hay vừa xoá chữ) hiện bản dịch máy nhạt trong ô, không còn chỉ Translation…; cả câu trong editor Vocabulary |
| LOOKUP-142 | `cf23bbd` | Câu + bản dịch trong popup/editor là một khối: cùng giãn dòng 26px, không khoảng thừa giữa câu và bản dịch |
| LOOKUP-143 | `72a1a3b` | Popup: từ của sách có ✓ đỏ, chỉ vào thấy tên sách · bài; bấm xoá thì từ vào thùng rác của phần sách đó (Restore được); sửa lỗi xoá từ trong bài chỉ-từ-vựng từ popup không được lưu |
| LOOKUP-144 | `2061b96` | Popup: mọi khoảng cách đều 8px (dòng gõ nghĩa → pills, pills trong một nhóm, nhóm → nhóm, nhóm cuối → ô câu); bỏ kéo sát -8px ở dòng gõ |
| LOOKUP-145 | `9cef38c` | Ô câu trong popup/editor: pinyin, câu và bản dịch cách nhau đều 8px trên chữ (trước 10–12px) |
| LOOKUP-146 | `147ac1c` | Popup: Notes cách ô câu 8px trên chữ (trước 16px), thanh xanh của Notes cao đúng bằng chữ, danh sách trong Notes không thừa lề |
| LOOKUP-147 | `13a4797` | Sửa lỗi LOOKUP-146: thanh xanh của Notes co lại còn mẩu ngắn khi gõ; giờ thanh cao đủ dòng chữ (26px mỗi dòng), vẫn cách ô câu 8px |
| LOOKUP-148 | `764a00f` | Mọi khoảng cách giữa các phần trong popup từ và mọi editor (thẻ Lessons, thẻ định nghĩa/ví dụ Vocabulary, ô ＋) là 10px đo trên chữ (popup trước 8px, editor 16px); luật 7.2 đổi theo |
| LOOKUP-149 | `1e4237e` | Pinyin trong ô câu (popup và editor) cách câu 10px tính từ chân chữ pinyin (trước 12,5px) |
| LOOKUP-150 | `488db2f` | Popup tra từ: từ (tiêu đề) cách phần dưới 16px để không dính sát; dòng gõ nghĩa cách hàng pill dưới 10px tính từ chữ (trước 17px) |
| LOOKUP-151 | `b64abb6` | Từ lồng trong cụm (desolate trong project desolate): chỗ chữ thuộc cả hai cho từ ngắn, phần còn lại cho cụm, khi trỏ chuột và khi bấm, ở Lessons và Vocabulary |
| LOOKUP-152 | `641371e` | Popup nhỏ của Vocabulary (thẻ định nghĩa/ví dụ): từ cách nghĩa xanh và dòng định nghĩa 16px như popup tra từ, không còn dính sát |
| LOOKUP-153 | `cf78411` | Thẻ định nghĩa/ví dụ của Vocabulary mở đúng popup tra từ của từ đó (pill nghĩa, kính lúp, Notes), ô câu thay bằng định nghĩa/ví dụ của thẻ và nghĩa của nó, sửa và lưu được; chỉ còn 2 loại popup |
| LOOKUP-154 | `260e33b` | Lưu nghĩa trên thẻ định nghĩa/ví dụ không còn nhảy sang thẻ từ; bản dịch máy của định nghĩa trong popup dùng font thường, pixel chỉ cho placeholder |
| LOOKUP-155 | `0fc22e4` | Popup thẻ định nghĩa/ví dụ: dòng dịch dưới câu dùng đúng mã dòng dịch câu thường (viết đầy đủ, gợi ý Translation), bỏ bản dịch bị cắt «…» và chữ «Its meaning» |
| LOOKUP-156 | `e33fc7b` | Cách đọc tiếng Nhật: 他 mặc định ほか; bấm chữ kana trên kanji để sửa tay, lưu cho từ đó ở mọi câu; ô câu popup không còn tràn furigana; từ chỉ có kanji trong bài tiếng Nhật mở popup tiếng Nhật |
| LOOKUP-157 | `93379ed` | Popup từ tiếng Nhật: dòng cách đọc dưới từ (kana + romaji), sửa kana ngay tại đó; bỏ kiểu bấm chữ đọc bên ngoài |
| LOOKUP-158 | `5d9d19d` | Ô cách đọc trong popup bỏ gạch dưới, trông như chữ thường, bấm vào là sửa |
| LOOKUP-159 | `0d7981d` | Cách đọc tự sửa: chỉ áp cho đúng từ đó (không lan vào kanji trong từ ghép như その他), bỏ thì theater về lại đúng; popup chỉ vẽ lại khi có cách đọc của chính nó |
| LOOKUP-160 | `672cf42` | Đóng popup từ không còn báo “từ”: khi nghĩa không đổi (so nghĩa bỏ qua khoảng trắng); xoá hết nghĩa thì báo “no meaning” |
| LOOKUP-161 | `45ae0d1` | Popup từ tiếng Trung: sửa pinyin tại chỗ như cách đọc tiếng Nhật (dấu thanh hoặc số), dùng cho từ đó ở mọi nơi |
| LOOKUP-162 | `7bab499` | Furigana/pinyin/ruby trên câu tối thiểu 12 px ở mọi popup, ô sửa và thẻ (trước có chỗ chỉ ~8 px) |
| LOOKUP-163 | `7bab499` | Từ lồng nhau (寒い trong 肌寒い): từ dài một màu, một dòng furigana; từ con gạch chân màu của nó, ở mọi chế độ |
| LOOKUP-164 | `b4fcd0f` | Ô nghĩa: chữ gõ dở không được lưu khi bấm chỗ khác; xoá hết nghĩa thì con trỏ vào ô ngay; từ đã có mà không còn nghĩa thì viền đỏ, không cho đóng tới khi có nghĩa; dịch máy không còn hiện &#10; |
| LOOKUP-165 | `e02edac` | Viền đỏ báo thiếu nghĩa dày 5 px |
| LOOKUP-166 | `6bb7956` | Từ lồng: nền nhạt thay gạch chân; từ tự tạo của thẻ thắng từ dài/chồng; hover đúng phần bấm ra |
| LOOKUP-167 | `45b41f7` | Sửa pill nghĩa: lần bấm đầu đặt con trỏ đúng chỗ bấm, không nhảy về cuối chữ |
| LOOKUP-168 | `998c45d` | Popup Shift (từ/cụm tự chọn) hiện cách đọc kana/romaji hay pinyin ngay khi có, kể cả khi con trỏ đang ở ô nghĩa |
| LOOKUP-169 | `767fd10` | Từ nhỏ nằm trong từ lớn không còn tô (nền nhạt) trên câu đó: chỉ hiện và mở từ lớn; từ nhỏ vẫn hiện ở chỗ nó đứng riêng; từ tự tạo trên thẻ này vẫn thắng từ dài hơn của thẻ khác; mọi mode, editor, Lessons và Vocabulary |
| LOOKUP-170 | `704ec32` | Gõ ngay trước/sau từ tô xanh (từ của bạn, từ lookup) trong ô gõ không còn bị xanh theo; lưu ra vẫn sạch. |
| LOOKUP-171 | `e9e92a1` | Dán Notes có danh sách: bỏ khối đoạn văn bọc trong mỗi gạch đầu dòng, chữ nằm cùng dòng với dấu chấm (sửa cả ghi chú đã dán trước). |
| LOOKUP-172 | `4c2d7b4` | Extension 1.6.96: chữ đã là ngôn ngữ nghĩa (vd. tiếng Việt) thì dịch sang ngôn ngữ thứ hai chọn trong Settings (mặc định English); ngoại ngữ vẫn dịch sang ngôn ngữ nghĩa |
| LOOKUP-173 | `c42fa32` | Extension 1.6.97: Settings đổi tên thành Translate into và Reverse; chữ trong các ô chọn căn giữa |
| LOOKUP-174 | `67ff148` | Extension 1.6.98: ô chọn trong Settings chỉ rộng vừa lựa chọn đang hiện |
| LOOKUP-175 | `97d52d7` | Extension 1.6.99: lấy độ dài từng câu phụ đề YouTube khi tạo bài |
| LOOKUP-176 | `f982cf9` | Popup từ: chữ kana không có furigana giờ cách pill nghĩa bằng chữ Hán, không còn xa hơn |
| LOOKUP-177 | `4611618` | Quick back sentences join the look-up zones |
| LOOKUP-178 | `821916b` | Click looks up despite stray selection; word page sentences and examples look up; popup pills evenly spaced |
| LOOKUP-179 | `82d00f5` | Return in the word popup keeps an edited example translation (as a click outside); Quick repaints its card after a popup from its sentence |
| LOOKUP-180 | `630ebbf` | Clicking a sentence card's own word opens the same popup as ✏️ (sentence and translation editable) |
| LOOKUP-181 | `b8cf3c8` | Click a grey meaning pill to make it the main meaning |

Hàm chính: `highlightVocabInHtml`, `markLookup`, `markTip`, `showVocabPopup`, `showWordView`, `showVocabAddPopup`, `fitLookupMarks`, `fitHighlights`.

---

### LIVES: Người trong muôn nghề · Many Lives
| Mã | Commit | Là gì |
|---|---|---|
| LIVES-1 | `f5ef567` | Sân chơi luyện nói (bật trong ⚙️ Settings, chip 🎭): 76 cảnh đời trong 13 chặng, mỗi ngày một cảnh; 📖 Learn đọc hội thoại song ngữ, 🎭 Role-play máy đọc lời người kia, bạn nói lời mình rồi Show để đối chiếu, chấm Good/Again |
| LIVES-2 | `b02a0bc` | Sân khấu ảo: phông trời trôi, cảnh vật, hai nhân vật hoạt hình (chớp mắt, nhấp nhô, mấp máy miệng khi nói), bong bóng thoại tô từ đang đọc; nhập vai bằng micro: hiện lời bạn nói, chấm % khớp, tô xanh/đỏ từng từ, Try again |
| LIVES-3 | `5e8de05` | Chỉ một ngôn ngữ trong cảnh, bỏ hết tiếng Việt; chọn ngôn ngữ bằng cờ (🇬🇧, 🇨🇳); 76 cảnh tiếng Trung viết theo văn hoá Trung Quốc; giọng đọc và micro theo ngôn ngữ; lượt của bạn không gợi ý, Show mới hiện câu; bỏ chấm % và Good/Again, cuối cảnh chỉ còn Diễn lại / Xong |
| LIVES-4 | `2ecd697` | Thêm 🇯🇵 tiếng Nhật và 🇰🇷 tiếng Hàn, mỗi thứ tiếng đủ 76 cảnh viết theo văn hoá (kính ngữ, 존댓말/반말, お盆, 추석, 敷金・礼金, 보증금·월세…); giọng đọc và micro ja-JP / ko-KR; nút trong cảnh bằng tiếng đó; trên điện thoại chỉ hiện cờ |
| LIVES-5 | `818a820` | Nhân vật đa dạng hơn: kính, mũ, râu, khuyên tai, nơ, áo cổ; bác sĩ mặc áo blouse |
| LIVES-6 | `c26d145` | Lives: Listening… trên nút mic và bong bóng có dấu … chạy |

### HATCH: Ấp trứng · đọc đủ 50 câu rồi mới học
| Mã | Commit | Là gì |
|---|---|---|
| HATCH-1 | `723e71d` | Từ New phải đọc đủ 50 câu khác nhau (tự thu khi câu nằm trên màn hình, mọi mode, Lessons/Vocabulary, máy tính/điện thoại) mới nở và vào New; 🥚 Nest pixel: trứng nứt dần, con vật nở, hũ ngọc theo nguồn, đi săn ở thư viện/Wikipedia/từ điển/web; extension 1.6.88 tô vàng từ đang ấp và thu câu trên mọi trang |
| HATCH-2 | `2f1137b` | Nút 🥚 thành bong bóng nổi kiểu chat-head Android (kéo được, dính mép, nhớ chỗ); câu thu được bắn trứng pixel bay vào bong bóng +1; màn nở: trứng lắc, nứt, tách đôi, con vật nhảy ra với tia pixel, không nền tối |
| HATCH-3 | `b0a1d67` | Bong bóng 🥚 kéo đi đâu cũng được, thả đâu nằm đó (không dính mép); extension 1.6.89 có bong bóng 🥚 riêng trên trang, trứng pixel bay từ từ vào bong bóng +1 |
| HATCH-4 | `f9ec1a4` | Collect: con đường thu thập chủ động cho một nhóm trứng (bài sách): tự tìm câu ở thư viện, từ điển, Wikipedia nhiều trang, cuộn đọc là thu, nở thì tự sang trứng kế, xong thì ▶ Study now |
| HATCH-5 | `01a3ff2` | Thế giới trứng: bấm bong bóng 🥚 mở bản đồ pixel nhìn từ trên, đi 4 hướng (phím mũi tên/WASD, pad + nút A trên điện thoại, chạm để đi tới); nhặt trứng ở Egg Meadow mang vào Library/Wiki Temple/Dictionary Tower đọc câu từng hộp thoại, đủ 50 thì nở, con vật đi lang thang trên bản đồ; Nest là một toà nhà |
| HATCH-6 | `2b65b75` | Thế giới trứng lớn hơn: nông trại, dân làng, câu cá, rương, đánh quái bằng từ, 7 nhân vật, cấp, bản đồ nhỏ, ngày/đêm |
| HATCH-7 | `9ea395e` | Bỏ trò hỏi nghĩa trong thế giới trứng: bỏ quái, trận đánh và tim |
| HATCH-8 | `d7affdf` | Máy đọc trong Collect: Next ▶ / Auto, tự lấy câu lần lượt từ thư viện, từ điển, Wikipedia, Wiktionary, Wikiquote, Wikinews, Wikisource, Wikivoyage, Wikibooks; nút đọc cho mọi trứng |
| HATCH-9 | `eacbccf` | ⚡ Tự gom không cần đọc: app tự lấy câu cho mọi trứng (3 trứng một lúc), đủ 50 thì nở thẳng vào New; có thanh tiến độ và Stop |
| HATCH-10 | `0edc02d` | Bấm bong bóng 🥚 của extension mở thế giới trứng trong app (đưa tab wikiPhidia lên hoặc mở tab mới), giống bong bóng trong app; extension 1.6.90 |
| HATCH-11 | `ab869cf` | Nút 🥚 hiện ngay khi mở app (cả ở Today); bỏ thế giới nhân vật, bấm 🥚 mở lại Nest; extension 1.6.91 cũng mở Nest |
| HATCH-12 | `8477a8a` | Trứng tự gom câu khi bạn không thao tác (thư viện, từ điển, Tatoeba và Youdao qua extension, Wikipedia), đủ 50 câu tự nở vào New |
| HATCH-13 | `5b930aa` | Nest: nút 🔨 Smash, búa pixel đập vỡ trứng của từ đã biết và xóa từ (vỏ vỡ, lòng đỏ bẹp), ↶ Undo/⌘Z đưa lại |
| HATCH-14 | `718f586` | Nest/Hunt/Collect cách đều 16px, nút Eggs dính trên cùng; ✕ xóa từng câu đã thu (có Undo, không thu lại) |
| HATCH-15 | `31d2dc8` | Bỏ chữ hướng dẫn trong Nest; Undo bằng ⌘/Ctrl+Z (nút chỉ trên điện thoại); búa thật chéo lên; đập ra trứng sống, nở có nứt và chui ra |
| HATCH-16 | `6a9ed3c` | Búa đập từ đúng vị trí và tư thế con trỏ |
| HATCH-17 | `80a16f6` | Búa luôn nằm trên mảnh vỏ và giọt trứng |
| HATCH-18 | `85492ec` | Bỏ tự gom câu cho trứng khi rảnh (cho mượt) |
| HATCH-19 | `0eef96e` | Trứng nở sau 20 câu thay vì 50 |
| HATCH-20 | `31c3716` | Số trứng 🥚 đếm lại lúc trình duyệt rảnh, gộp nhiều lần thành một, không còn chạy ngay sau mỗi lần chấm hay dựng sidebar |
| HATCH-21 | `8958e61` | Nest: nút ngắn (▶ Read, ⚡ Hatch all, 🔨 Smash), hover không đổi màu nút (cả dark), trứng nở chỉ hiện từ |
| HATCH-22 | `6d5e506` | Trứng, sách và boss bỏ khung tròn có viền, to hơn, vẫn kéo thả và có số |
| HATCH-23 | `f25a091` | Trứng, sách, boss to ngang nhau ~50px; trứng ở extension cũng bỏ khung tròn (1.6.106) |
| HATCH-24 | `c254060` | Boss cũng tự né khi màn hình đổi (như trứng và sách) |
| HATCH-25 | `2896382` | Mở khóa: ổ khóa và chữ mất cùng lúc; trứng, sách, boss hover không còn nền |

### BOOKS: Library · sách từ vựng
| Mã | Commit | Là gì |
|---|---|---|
| BOOKS-0 | `e4cf1f3` | Library trước khi có sách từ vựng (종합 한국어, HSK 标准教程) |
| BOOKS-1 | `bb67e8c` | Sách từ vựng English Vocabulary B1, B2, C1, C2 (~6.400 từ CEFR) trong Library: chặng theo chủ đề, ~40 từ/bài chia theo loại từ; nghĩa chưa có thì app tự tra khi mở bài; sách tải khi mở ngôn ngữ |
| BOOKS-2 | `72a1a3b` | Mọi từ của sách từ vựng tự vào kho từ (chạy ngầm từng bài khi có nghĩa, tra nghĩa theo lô bằng bộ dịch của app) để popup tra, tô trong câu, thu câu cho trứng |
| BOOKS-3 | `f9ec1a4` | Bài sách đếm cả trứng (🥚 n, thanh màu hổ phách), nút 🥚 Collect sentences; bấm học bài toàn trứng mở Collect thay vì Nothing to study; bấm từ trên trang Vocabulary mở popup (✓ đỏ) |
| BOOKS-4 | `624c681` | Sách từ vựng HSK 3–9, JLPT N3–N1, TOPIK II (tên chủ đề theo ngôn ngữ sách); chỉ tự thêm ngầm sách của ngôn ngữ bạn có bài riêng |
| BOOKS-5 | `bccce62` | Dọn: bỏ CSS .run-bar thừa; README luật 18 và danh sách kệ khớp máy đọc, tự gom và sách từ mới |
| BOOKS-6 | `8217948` | Sách giáo trình của ngôn ngữ bạn học cũng tự nạp ngầm đủ mọi phần của mọi bài (nạp trước sách từ vựng) và vào Today luôn, vẫn theo giới hạn thẻ mới mỗi ngày; bài của bạn được ưu tiên trước bài sách mới nạp |
| BOOKS-7 | `da41c92` | Thư mục không còn ruy băng ✓ (mặt trước và đầu thư mục), chỉ bìa từng bài có |
| BOOKS-8 | `5a74860` | Bấm bài bị khóa thì vào học luôn bài cần học trước, bỏ thông báo |
| BOOKS-9 | `bacb290` | Danh sách thư mục ngoài có khung nền giống bên trong thư mục |
| BOOKS-10 | `1cb9395` | Mở thư mục kiểu biến hình: thư mục phóng thành đầu, sách bay về chỗ; bỏ khung nền ngoài |
| BOOKS-11 | `e3babc2` | Mở/đóng thư mục tức thì, không hiệu ứng |
| BOOKS-12 | `4b4fece` | Hết khoảng trống giãn trong thư mục ngắn; bài khóa hiện chỗ cần học trước (🔒 → bài) |
| BOOKS-13 | `d4638ad` | Mở/đóng thư mục: mờ nhẹ tại chỗ ~120ms |
| BOOKS-14 | `d419c3e` | Trả lại hiệu ứng swipe khi mở/đóng thư mục |
| BOOKS-15 | `5648b5f` | Bài khóa hiện 🔒/xám ở mọi bìa (sách trong thư mục, đầu thư mục, kệ); tooltip trả như cũ |
| BOOKS-16 | `bd90ec8` | Mở thư mục kiểu đẩy trang: cũ và mới trượt cùng lúc, không mờ, không nháy |
| BOOKS-17 | `3c957f9` | Sách xếp chồng (thư mục, đầu thư mục) có viền sáng, thấy rõ từng cuốn |
| BOOKS-18 | `9cf1b00` | Swipe thư mục: bỏ hẳn màn cũ, chỉ màn mới trượt vào |
| BOOKS-19 | `d538376` | Viền sách xếp chồng nhẹ lại: 1px mờ + bóng mềm |
| BOOKS-20 | `89fa623` | Khung thư mục mở vừa đủ, không kéo dài thừa |
| BOOKS-21 | `b6ac040` | Bỏ viền sách; mọi sách cùng một kiểu bóng mềm, sách to bóng sâu hơn chút |
| BOOKS-22 | `1424874` | Swipe thư mục chậm lại, đều hơn (0,42 giây) |
| BOOKS-23 | `5844094` | Mở/đóng thư mục kiểu nảy lên thay cho swipe ngang |
| BOOKS-24 | `cc0dbbe` | Mở thư mục nhẹ lại: nhích lên 8px + hiện dần, bỏ nảy và phóng |
| BOOKS-25 | `8cd7382` | Mở/đóng thư mục kiểu lật bìa sách |
| BOOKS-26 | `601a05a` | Mở thư mục không animation; mở thì đầu thư mục lên trên, quay lại về đúng chỗ cũ |
| BOOKS-27 | `fc582a3` | README: bỏ câu cũ về swipe thư mục |
| BOOKS-28 | `e1d4094` | Bấm bài khóa (mọi nơi, Lessons và Vocabulary) là vào thẳng flashcard các từ chưa thuộc của bài chặn nó, tới 80% thì mở; 🔒 cả trong Search |
| BOOKS-29 | `9023ca2` | 🔒 của level (bìa, đầu thư mục, kệ, Search) có số đỏ ở góc: số từ còn phải học; thông báo 🔒 Level B · 🔤 4 / 🔓 Level B |
| BOOKS-30 | `3115f14` | Số đỏ trên 🔒 của level (bìa, Search) nằm đúng góc trên bên phải của icon, rộng cố định theo số chữ số |
| BOOKS-31 | `2c43ee6` | Số đỏ trên 🔒 của level (bìa, Search) nằm hẳn trong icon, sát góc trên bên phải |
| BOOKS-32 | `0171bf3` | Số đỏ trên 🔒 của level (bìa, Search) đặt tâm đúng góc trên bên phải của hình 🔒 thật, không còn lệch |
| BOOKS-33 | `302a0e5` | Bìa level nhỏ nhất: số đỏ nở sang trái nên không bị cắt, từ 100 trở lên hiện 99+ |
| BOOKS-34 | `856f4ab` | 🔒 của level trên bìa và trong Search chỉ còn hình khóa, bỏ số đỏ để không che gì |
| BOOKS-35 | `1a82654` | Tắt Library là tắt hết: không còn trong Statistics, thùng rác, menu thư mục, gợi ý topic, câu tìm cho từ, đọc và extension |
| BOOKS-36 | `8702420` | Tắt Library thì số lần ôn trong sách cũng không tính vào streak, lịch, Today, Statistics, số từ đã học |
| BOOKS-37 | `83be9b0` | Collected words go into the book that already holds the word |
| BOOKS-38 | `d49e033` | Hover ⚡ on a book: thin outline in the accent colour |
| BOOKS-39 | `8f1af96` | Every tile shows the same ⚡, no ▶ |
| BOOKS-40 | `01c2998` | 📖 words lock in both modes and on folder books and covers, lesson flag kept |
| BOOKS-41 | `de5ddd5` | Book ⚡ ring with no background; side buttons accent ring |
| BOOKS-42 | `3727b51` | Book ⚡ ring and bolt in a light accent tint with a soft dark edge; not greyed on locked covers |
| BOOKS-43 | `7f86b74` | Words-first lock mark is a light ⚡ (not 📖), never greyed, hidden while the round ⚡ button shows |
| BOOKS-44 | `db54cd3` | Book ⚡ always shown, bright yellow, no ring; fills with words ✓ in Quick; crackles when it becomes full and on hover |
| BOOKS-45 | `b4a9cba` | Name covers for books without video everywhere (map, banner), no undefined level badge, ⚡ at the cover top; no white hover on clear buttons; side buttons edge = background |
| BOOKS-46 | `6df7639` | Map books: one ⚡ each, also for books without a level (no ▶ Learn beside Quick) |
| BOOKS-47 | `a029b85` | No level number on book covers (map, shelf, sidebar notepad) |
| BOOKS-48 | `05ffc3c` | Open topic header right-click menu; YouTube imports side by side, tile where the lesson goes |

## Cách dùng

- **Lấy lại nguyên một phần:** "lấy lại FLASH-1". Tôi lấy đúng các hàm, CSS và HTML của phần đó từ commit tương ứng, ghép vào bản hiện tại, giữ nguyên các phần khác.
- **Trộn:** "POD-12 nhưng mặt sau như POD-8".
- **Chỉ xem:** "cho xem THEATER-10". Tôi mô tả lại hoặc chụp ảnh đúng phiên bản đó, không sửa gì.
- Mỗi lần sửa xong một phần, tôi thêm một dòng mới vào bảng của phần đó, kèm commit, để mã luôn chỉ đúng chỗ.
