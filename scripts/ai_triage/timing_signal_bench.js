// Đo tín hiệu timing của phép === so chuỗi trong V8/Node (mô phỏng server.js:46).
// Mục đích: Kiểm chứng độ lớn TÍN HIỆU cho finding F5. Đây là đo LOCAL trong tiến trình,
// KHÔNG đo nhiễu mạng, nên chỉ chứng minh tín hiệu nhỏ cỡ nào, không chứng minh khai thác từ xa.
// Kết quả đo 23/10/2026, Node v20.19.5: @0 ~3.52 ns, @20 ~4.12 ns, delta ~0.6 ns / 20 ký tự.
// Lưu ý: Bản đầu (nối/cắt chuỗi) cho kết quả ngược lý thuyết do cons/sliced-string phải làm phẳng;
// phải dùng String.fromCharCode (chuỗi phẳng) mới ra tín hiệu sạch.
// Dùng chuỗi PHẲNG (String.fromCharCode => SeqString, không cons/sliced).
const L = 21;
const base = []; for (let i=0;i<L;i++) base.push(115); // 's' lặp, secret toàn 's'
const secret = String.fromCharCode(...base);
// Ứng viên cùng độ dài, KHÁC secret, khác nhau ở vị trí mismatch cho trước.
function makeVariant(mismatchPos, salt){
  const a = base.slice();              // khớp 's' tới hết
  a[mismatchPos] = 100;                // 'd' != 's' tại mismatchPos
  a[L-1] = 33 + (salt % 90);           // thay đổi ký tự cuối để mỗi ứng viên khác nhau
  if (mismatchPos === L-1) a[mismatchPos] = 100; // vẫn đảm bảo khác tại pos
  return String.fromCharCode(...a);
}
const N = 4000, ITERS = 3000;
function buildSet(pos){ const s=[]; for(let i=0;i<N;i++) s.push(makeVariant(pos,i)); return s; }
const setEarly = buildSet(0);     // khác ở ký tự đầu
const setLate  = buildSet(L-1);   // khớp 20 ký tự, khác ký tự cuối
// Xác nhận không ứng viên nào == secret
let eq=0; for(const x of setEarly) if(x===secret) eq++; for(const x of setLate) if(x===secret) eq++;
function run(arr){ let acc=0; const t0=process.hrtime.bigint();
  for(let it=0;it<ITERS;it++) for(let i=0;i<N;i++){ if(secret===arr[i]) acc++; }
  return { ns:Number(process.hrtime.bigint()-t0)/(ITERS*N), acc }; }
for(let w=0;w<3;w++){ run(setEarly); run(setLate); }
const med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
let e=[],l=[]; for(let r=0;r<9;r++){ e.push(run(setEarly).ns); l.push(run(setLate).ns); }
console.log("Node",process.version,"| variants==secret:",eq,"(phải là 0)");
console.log("mismatch@0  median", med(e).toFixed(4),"ns");
console.log("mismatch@20 median", med(l).toFixed(4),"ns");
console.log("delta        ", (med(l)-med(e)).toFixed(4),"ns  (lý thuyết: >0 vì khớp nhiều hơn)");
