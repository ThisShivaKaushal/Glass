# Glass

This is Glass, that gonna make your Youtube aesthetic, not just aesthetic, may be your friend ask, bro how this even possible, if they are not coder, or they may be stupid..

# What does it do??

SO, it is basically a Browser extension tool, where it show the videos in blurred so that it looks aesthetic, as we know that youtube has a tons of blank spaces like at the downise of video, and many more places. So it gonna play the video in background and fill alll those balnks with cool blurred videos, so it feels you are wathcing in cinema. 

Screenshots: 
![preview](./preview.png)

# When to use

When you are completely bored, or watching videos then use it, because it is one of the best tool that gonna make you happy, and you will also take feel of that video.

# Details

This is made in two parts, and when both communicate with each other, it works. let me explain you.

### Part 1

We have threee files ```glass.html``` ```glass.css``` ```glass.js```. This lead to small box that opens when you click the extension icon. The switch and sliders save their values with ```chrome.storage.local```. As we know that this is chrome built in storage for extension.

### part 2

Here, we have two files ```extension.js``` and ```style.css```. Here, these are very important because they inject all the script into every youtube page so it works, means we can see the blured stuff.

   ##### How it works

   1. It finds the video with ```document.querySelector("#movie_player video")```.
   2. It makes a tiny 64x36 canvas, and every 100 ms it copies the current video frmae into it with ```drawimage```.
   3. CSS stretches that canvas over the whole screen, behind the pages.

# Issues

Because it works by modifying youtube's ```style.css```, whenever youtube chamges it's class name or Ids, such as ```movie_player``` and ```ytd-app```. Then it might stop working.

# How I get this Idea

I was scrolling Instagram and suddenly, a Reel came, and in which the creator was telling 'How can you do in ur Youtube like me.' And, as you guys know, I'm coder, hahahhaahh.. so instead of using that one I decided to make my one. Yo, profit of knwoing codinggg.

# How can you use it

Here's step by step given:

1. Open your powershell or Terminal.
2. Type or paste ```git clone https://github.com/ThisShivaKaushal/glass```.
3. After you get all the files.
4. Open your chrome, and go on manage extension or ```chrome://extension```.
5. Enable Developer Mode.
6. You will get two options, Load unpacked and Load packed.
7. Click on Load Unpacked and go to the your github clone file path.
8. And that's it, the Glass extesnion is now on your computer.
9. Open youtube, and paly videos, and enable it.
10. If it not work, enable it and then refresh the page.

# Tested

It is basically tested on Chrome, and Brave browser, so it there is some issues if you open in any another browser. 

# License

This chrome extension is under MIT License.

