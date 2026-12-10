(function () {
  const box = document.createElement('div');
  box.style.cssText = 'display:none;position:fixed;inset:0;z-index:99999;background:#000';
  const big = document.createElement('img');
  big.style.cssText = 'width:100%;height:100%;object-fit:contain';
  const x = document.createElement('button');
  x.textContent = '✕';
  x.style.cssText = 'position:absolute;top:16px;left:16px;font-size:24px;width:44px;height:44px;border:0;border-radius:50%;background:#333;color:#fff';
  box.append(big, x);
  document.body.appendChild(box);
  box.onclick = () => box.style.display = 'none';

  const isMain = el => el.tagName === 'IMG' && el !== big && el.clientWidth > window.innerWidth * 0.7;

  document.addEventListener('load', e => {
    if (isMain(e.target)) e.target.style.objectFit = 'contain';
  }, true);

  document.addEventListener('click', e => {
    if (!isMain(e.target)) return;
    e.preventDefault();
    e.target.style.objectFit = 'contain';
    big.src = e.target.src;
    box.style.display = 'block';
  });
})();
