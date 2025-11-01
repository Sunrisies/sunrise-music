// 创建音乐播放器的JavaScript代码
document.addEventListener('DOMContentLoaded', async function () {
    // 在创建音频元素后添加歌词显示相关代码
    const lyricsContainer = document.createElement('div');
    lyricsContainer.className = 'lyrics-container';
    lyricsContainer.style.display = 'none';
    document.body.appendChild(lyricsContainer);

    // 解析歌词的函数
    function parseLyrics(lrc) {
        const lines = lrc.split('\n');
        const result = [];
        const timeReg = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/;

        lines.forEach(line => {
            const match = timeReg.exec(line);
            if (match) {
                const minutes = parseInt(match[1]);
                const seconds = parseInt(match[2]);
                const milliseconds = parseInt(match[3]);
                const time = minutes * 60 + seconds + milliseconds / 1000;
                const text = line.replace(timeReg, '').trim();
                if (text) {
                    result.push({ time, text });
                }
            }
        });

        return result;
    }

    // 显示歌词的函数
    function displayLyrics(lyrics) {
        lyricsContainer.innerHTML = '';
        lyrics.forEach((line, index) => {
            const lyricLine = document.createElement('div');
            lyricLine.className = 'lyric-line';
            lyricLine.textContent = line.text;
            lyricLine.dataset.time = line.time;
            lyricsContainer.appendChild(lyricLine);
        });
    }

    // 更新当前歌词高亮
    function updateCurrentLyric(currentTime) {
        const lines = lyricsContainer.querySelectorAll('.lyric-line');
        let activeLine = null;

        lines.forEach(line => {
            const time = parseFloat(line.dataset.time);
            if (time <= currentTime) {
                activeLine = line;
            }
            line.classList.remove('active');
        });

        if (activeLine) {
            activeLine.classList.add('active');
            // 滚动到当前歌词
            activeLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    // 添加歌词样式
    const style = document.createElement('style');
    style.textContent = `
        .lyrics-container {
            position: fixed;
            top: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 80%;
            max-width: 600px;
            height: 200px;
            overflow-y: auto;
            background: rgba(0, 0, 0, 0.7);
            color: white;
            padding: 20px;
            text-align: center;
            z-index: 1000;
        }
        
        .lyric-line {
            margin: 10px 0;
            font-size: 16px;
            opacity: 0.7;
            transition: all 0.3s;
        }
        
        .lyric-line.active {
            opacity: 1;
            font-size: 18px;
            color: #1db954;
        }

        .volume-container {
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 10px 0;
        }

        .volume-slider {
            width: 100px;
            height: 4px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 2px;
            cursor: pointer;
            position: relative;
        }

        .volume-progress {
            height: 100%;
            background: #1db954;
            border-radius: 2px;
            width: 70%;
        }

        .volume-icon {
            color: white;
            cursor: pointer;
        }
    `;
    document.head.appendChild(style);

    // 歌曲数据
    const songs = await (await fetch('./list.json')).json()
    fetch('https://api.xfyun.club/musicAll/?lyric=2758218600').then(res => res.json()).then(data => {
        console.log(data)
    })

    // 创建音乐按钮
    const musicButton = document.createElement('div');
    musicButton.id = 'music-button';
    musicButton.innerHTML = '🎵';
    musicButton.draggable = true;
    document.body.appendChild(musicButton);

    // 创建音乐播放器容器
    const musicPlayer = document.createElement('div');
    musicPlayer.className = 'music-player-container';
    musicPlayer.id = 'music-player';
    musicPlayer.style.display = 'none';
    document.body.appendChild(musicPlayer);

    // 创建播放器内部结构
    const playerContent = document.createElement('div');
    playerContent.className = 'sunrise-insideSong';
    musicPlayer.appendChild(playerContent);

    // 创建专辑封面容器
    const albumContainer = document.createElement('div');
    albumContainer.className = 'album-art-container';
    playerContent.appendChild(albumContainer);

    // 创建专辑封面图片
    const albumArt = document.createElement('img');
    albumArt.src = songs[0].cover;
    albumArt.alt = '专辑封面';
    albumArt.className = 'sunrise-musicPicture';
    albumContainer.appendChild(albumArt);

    // 创建专辑封面遮罩
    const albumOverlay = document.createElement('div');
    albumOverlay.className = 'album-art-overlay';
    albumOverlay.innerHTML = '<i class="fas fa-music"></i>';
    albumContainer.appendChild(albumOverlay);

    // 创建歌曲信息容器
    const songInfo = document.createElement('div');
    songInfo.className = 'song-info';
    playerContent.appendChild(songInfo);

    // 创建歌曲标题
    const songTitle = document.createElement('div');
    songTitle.className = 'song-title';
    songTitle.textContent = songs[0].title;
    songInfo.appendChild(songTitle);

    // 创建歌手信息
    const songArtist = document.createElement('div');
    songArtist.className = 'song-artist';
    songArtist.textContent = songs[0].artist;
    songInfo.appendChild(songArtist);

    // 创建播放控制按钮容器
    const playerControl = document.createElement('div');
    playerControl.className = 'sunrise-playerControl';
    songInfo.appendChild(playerControl);

    // 创建上一首按钮
    const previousBtn = document.createElement('button');
    previousBtn.className = 'control-btn previous-btn';
    previousBtn.innerHTML = '<i class="fas fa-step-backward"></i>';
    playerControl.appendChild(previousBtn);

    // 创建播放/暂停按钮
    const playPauseBtn = document.createElement('button');
    playPauseBtn.className = 'control-btn play-pause-btn';
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    playerControl.appendChild(playPauseBtn);

    // 创建下一首按钮
    const nextBtn = document.createElement('button');
    nextBtn.className = 'control-btn next-btn';
    nextBtn.innerHTML = '<i class="fas fa-step-forward"></i>';
    playerControl.appendChild(nextBtn);

    // 创建音量控制容器
    const volumeContainer = document.createElement('div');
    volumeContainer.className = 'volume-container';
    songInfo.appendChild(volumeContainer);

    // 创建音量图标
    const volumeIcon = document.createElement('i');
    volumeIcon.className = 'fas fa-volume-up volume-icon';
    volumeContainer.appendChild(volumeIcon);

    // 创建音量滑块
    const volumeSlider = document.createElement('div');
    volumeSlider.className = 'volume-slider';
    volumeContainer.appendChild(volumeSlider);

    // 创建音量进度条
    const volumeProgress = document.createElement('div');
    volumeProgress.className = 'volume-progress';
    volumeSlider.appendChild(volumeProgress);

    // 创建播放列表按钮
    const togglePlaylistBtn = document.createElement('button');
    togglePlaylistBtn.className = 'toggle-playlist-btn';
    togglePlaylistBtn.innerHTML = '<i class="fas fa-list"></i>';
    songInfo.appendChild(togglePlaylistBtn);

    // 创建播放列表部分
    const playlistSection = document.createElement('div');
    playlistSection.className = 'playlist-section';
    musicPlayer.appendChild(playlistSection);

    // 创建播放列表标题
    const playlistTitle = document.createElement('h3');
    playlistTitle.className = 'playlist-title';
    playlistTitle.innerHTML = '<i class="fas fa-list"></i> 播放列表';
    playlistSection.appendChild(playlistTitle);

    // 创建播放列表容器
    const songList = document.createElement('div');
    songList.className = 'playlist';
    songList.id = 'song-list';
    playlistSection.appendChild(songList);

    // 创建音频元素
    const audioPlayer = document.createElement('audio');
    audioPlayer.id = 'audio-player';
    audioPlayer.innerHTML = '<source src="" type="audio/mpeg"> 您的浏览器不支持音频元素。';
    document.body.appendChild(audioPlayer);

    // 设置初始音量
    audioPlayer.volume = 0.7;

    // 音量控制功能
    volumeSlider.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audioPlayer.volume = percent;
        volumeProgress.style.width = `${percent * 100}%`;

        // 更新音量图标
        if (percent === 0) {
            volumeIcon.className = 'fas fa-volume-mute volume-icon';
        } else if (percent < 0.5) {
            volumeIcon.className = 'fas fa-volume-down volume-icon';
        } else {
            volumeIcon.className = 'fas fa-volume-up volume-icon';
        }
    });

    // 音量图标点击切换静音
    volumeIcon.addEventListener('click', function () {
        if (audioPlayer.volume > 0) {
            audioPlayer.dataset.prevVolume = audioPlayer.volume;
            audioPlayer.volume = 0;
            volumeProgress.style.width = '0%';
            this.className = 'fas fa-volume-mute volume-icon';
        } else {
            audioPlayer.volume = parseFloat(audioPlayer.dataset.prevVolume || 0.7);
            volumeProgress.style.width = `${audioPlayer.volume * 100}%`;
            this.className = 'fas fa-volume-up volume-icon';
        }
    });

    // 创建一个变量来存储计时器ID
    let hideTimer;

    // 创建一个函数来处理播放器隐藏逻辑
    function scheduleHide() {
        // 清除之前的计时器
        if (hideTimer) {
            clearTimeout(hideTimer);
        }

        // 设置新的计时器
        hideTimer = setTimeout(function () {
            musicPlayer.style.display = 'none';
            musicButton.style.display = 'block';
            lyricsContainer.style.display = 'none';
        }, 300000);
    }

    // 初始化播放列表
    songs.forEach((song, index) => {
        const playlistItem = document.createElement('div');
        playlistItem.classList.add('playlist-item');
        if (index === 0) playlistItem.classList.add('active');

        playlistItem.innerHTML = `
            <img src="${song.picurl}" alt="歌曲封面">
            <div class="playlist-info">
                <div class="playlist-song-title">${song.name}</div>
                <div class="playlist-song-artist">${song.artistsname}</div>
            </div>
            <div class="playlist-duration">${(song.duration / 60).toFixed(2)}</div>
        `;

        playlistItem.addEventListener('click', function () {
            // 加载歌词
            fetch(`https://api.xfyun.club/musicAll/?lyric=${song.id}`)
                .then(res => res.json())
                .then(data => {
                    if (data.code === 200 && data.lrc.lyric) {
                        const lyrics = parseLyrics(data.lrc.lyric);
                        displayLyrics(lyrics);
                        lyricsContainer.style.display = 'block';
                    }
                });

            // 移除所有active类
            document.querySelectorAll('.playlist-item').forEach(item => {
                item.classList.remove('active');
            });
            // 添加active类到当前项
            this.classList.add('active');

            // 更新歌曲信息
            songTitle.textContent = song.title;
            songArtist.textContent = song.artist;
            albumArt.src = song.cover;

            // 播放歌曲
            audioPlayer.play();
            playPauseBtn.querySelector('i').classList.remove('fa-play');
            playPauseBtn.querySelector('i').classList.add('fa-pause');
            albumArt.classList.remove('paused');

            // 重置计时器
            scheduleHide();
        });

        songList.appendChild(playlistItem);
    });

    // 拖拽功能
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    musicButton.addEventListener('dragstart', function (e) {
        isDragging = true;
        const rect = musicButton.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
        musicButton.style.opacity = '0.8';
    });

    musicButton.addEventListener('dragend', function (e) {
        isDragging = false;
        musicButton.style.opacity = '1';
    });

    document.addEventListener('dragover', function (e) {
        e.preventDefault();
        if (isDragging) {
            const newX = e.clientX - offsetX;
            const newY = e.clientY - offsetY;
            musicButton.style.left = newX + 'px';
            musicButton.style.top = newY + 'px';
            musicButton.style.right = 'auto';
            musicButton.style.transform = 'none';
        }
    });

    // 点击按钮显示播放器
    musicButton.addEventListener('click', function () {
        const buttonRect = musicButton.getBoundingClientRect();
        const playerRect = musicPlayer.getBoundingClientRect();

        // 隐藏按钮
        musicButton.style.display = 'none';

        // 设置播放器位置
        musicPlayer.style.top = (buttonRect.top + buttonRect.height) + 'px';
        musicPlayer.style.right = '10px';

        // 显示播放器
        musicPlayer.style.display = 'block';

        // 启动计时器
        scheduleHide();
    });

    // 播放/暂停功能
    playPauseBtn.addEventListener('click', function () {
        if (audioPlayer.paused) {
            audioPlayer.play();
            this.querySelector('i').classList.remove('fa-play');
            this.querySelector('i').classList.add('fa-pause');
            albumArt.classList.remove('paused');
        } else {
            audioPlayer.pause();
            this.querySelector('i').classList.remove('fa-pause');
            this.querySelector('i').classList.add('fa-play');
            albumArt.classList.add('paused');
        }
        // 重置计时器
        scheduleHide();
    });

    // 更新歌词
    audioPlayer.addEventListener('timeupdate', function () {
        if (!audioPlayer.paused) {
            updateCurrentLyric(audioPlayer.currentTime);
        }
    });

    // 上一首功能
    previousBtn.addEventListener('click', function () {
        const activeItem = document.querySelector('.playlist-item.active');
        let prevItem = activeItem.previousElementSibling;

        if (!prevItem) {
            prevItem = document.querySelector('.playlist-item:last-child');
        }

        prevItem.click();
        // 重置计时器
        scheduleHide();
    });

    // 下一首功能
    nextBtn.addEventListener('click', function () {
        const activeItem = document.querySelector('.playlist-item.active');
        let nextItem = activeItem.nextElementSibling;

        if (!nextItem) {
            nextItem = document.querySelector('.playlist-item:first-child');
        }

        nextItem.click();
        // 重置计时器
        scheduleHide();
    });

    // 切换播放列表显示/隐藏
    togglePlaylistBtn.addEventListener('click', function () {
        playlistSection.classList.toggle('show');

        // 更新按钮图标
        if (playlistSection.classList.contains('show')) {
            this.innerHTML = '<i class="fas fa-times"></i>';
        } else {
            this.innerHTML = '<i class="fas fa-list"></i>';
        }
        // 重置计时器
        scheduleHide();
    });

    // 添加鼠标移动事件监听
    musicPlayer.addEventListener('mousemove', scheduleHide);
    musicPlayer.addEventListener('mouseleave', scheduleHide);
    lyricsContainer.addEventListener('mousemove', scheduleHide);
    lyricsContainer.addEventListener('mouseleave', scheduleHide);

    // 格式化时间函数
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';

        const minutes = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }
});
