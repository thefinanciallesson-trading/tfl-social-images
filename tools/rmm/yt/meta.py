import re,json
B='/home/claude/rmm/build/'
SITE='https://thefinanciallesson.com/rainbow'
M={
1:('Rainbow Momentum Method Explained: The Big Picture | Lesson 1','what the Rainbow Momentum Method is, the six EMAs and two VWAPs it uses, and how a trade moves from start to finish','#tradingstrategy','rainbow momentum method,ema trading strategy,day trading strategy for beginners,momentum trading explained,ema and vwap strategy,5 minute chart strategy,trading for beginners,learn to trade'),
2:('How to Read a 5-Minute Candle for Day Trading | Rainbow Momentum Method Lesson 2','how to read one five-minute candle: open, high, low, close, bodies, wicks, and why only a completed candle counts','#candlesticks','how to read candlesticks,5 minute candle explained,candlestick wicks explained,candle body vs wick,day trading candles,candlesticks for beginners,trading for beginners,rainbow momentum method'),
3:('The 5, 8 and 13 EMA Explained for Beginners | Rainbow Momentum Method Lesson 3','the fast EMAs (5, 8 and 13): what each one does, and why the orange 8 EMA is the main trade-management line','#ema','5 ema strategy,8 ema explained,13 ema,exponential moving average explained,fast ema day trading,ema for beginners,trading for beginners,rainbow momentum method'),
4:('The 24, 110 and 250 EMA Explained: Trend Direction | Rainbow Momentum Method Lesson 4','the slow EMAs (24, 110 and 250): intermediate direction, the broader trend, and why they can act as obstacles','#ema','24 ema,110 ema,250 ema,slow moving averages explained,trend direction ema,ema trend for beginners,trading for beginners,rainbow momentum method'),
5:('How to Read EMA Ribbons (The Rainbow) for Beginners | Rainbow Momentum Method Lesson 5','reading all six EMAs together: stacked, spread out, compressed or tangled, and what each look says about momentum','#ema','ema ribbon explained,moving average ribbon,how to read ema ribbon,ema compression,trend strength ema,ema for beginners,trading for beginners,rainbow momentum method'),
6:('Futures VWAP Explained for Beginners | Rainbow Momentum Method Lesson 6','the pink Futures VWAP: what VWAP measures, when it resets, and why price above or below it is evidence, not a signal','#vwap','vwap explained,futures vwap,vwap for beginners,how to use vwap,vwap day trading,above or below vwap,trading for beginners,rainbow momentum method'),
7:('Session VWAP Explained: Asia, London, New York | Rainbow Momentum Method Lesson 7','the cyan session VWAPs for Asia, London and New York, and what it means when they agree or disagree with the Futures VWAP','#vwap','session vwap,anchored vwap explained,london session vwap,new york session vwap,asia session trading,vwap for beginners,trading for beginners,rainbow momentum method'),
8:('Key Levels for Day Trading Explained | Rainbow Momentum Method Lesson 8','key levels like the previous day high and low: why they matter, and how to tell rejection from acceptance','#keylevels','key levels trading,previous day high and low,support and resistance for beginners,rejection vs acceptance,day trading levels,trading for beginners,learn to trade,rainbow momentum method'),
9:('Opening Range and Initial Balance Explained | Rainbow Momentum Method Lesson 9','the opening range and the initial balance: how the first part of the session sets levels to watch, and why breakouts can fail','#openingrange','opening range explained,initial balance trading,opening range breakout,failed breakout,day trading the open,trading for beginners,learn to trade,rainbow momentum method'),
10:('RSI Explained for Beginners: 69, 50 and 31 | Rainbow Momentum Method Lesson 10','RSI 9 in the Rainbow Momentum Method: the 69, 50 and 31 levels, the yellow smoothing line, and a healthy reset versus a real breakdown','#rsi','rsi explained,rsi for beginners,rsi 9 settings,rsi 50 level,rsi smoothing line,rsi reset vs breakdown,trading for beginners,rainbow momentum method'),
11:('MACD Explained for Beginners: Expanding vs Contracting | Rainbow Momentum Method Lesson 11','MACD 8, 21, 5: separation, contraction during pullbacks, and a temporary opposing cross versus a real reversal','#macd','macd explained,macd for beginners,macd 8 21 5,macd histogram,macd crossover,macd contraction pullback,trading for beginners,rainbow momentum method'),
12:('Look Left: Read Price History Before You Trade | Rainbow Momentum Method Lesson 12','looking left: how the moves, pullbacks and levels that came before help you judge what the chart is doing now','#priceaction','look left trading,read price history,price action for beginners,normal pullback,trend context,chart reading,trading for beginners,rainbow momentum method'),
13:('When Momentum Can Develop: Market Conditions Explained | Rainbow Momentum Method Lesson 13','the market conditions where momentum can develop: a substantial move first, a crossover second, and an organized Rainbow','#momentumtrading','market conditions trading,momentum trading,trending vs choppy market,when to trade momentum,ema trend conditions,trading for beginners,learn to trade,rainbow momentum method'),
}
def titles(n):
    f=B+('l1.html' if n==1 else f'l{n}_scenes.js');s=open(f).read();T={}
    for m in re.finditer(r"S\.id===(\d+)",s):
        t=re.search(r"title\('((?:[^'\\]|\\.)*)'",s[m.end():m.end()+900])
        if t and int(m.group(1))>1: T.setdefault(int(m.group(1)),t.group(1).replace("\\'","'"))
    return T
def tc(s):
    small={'a','an','the','and','or','of','to','in','on','vs','at','by'}
    w=s.lower().split();return ' '.join(x if (i and x in small) else x[:1].upper()+x[1:] for i,x in enumerate(w)).replace('Ema','EMA').replace('Emas','EMAs').replace('Vwap','VWAP').replace('Rsi','RSI').replace('Macd','MACD')
def fmt(t): t=int(t);return f'{t//60}:{t%60:02d}'
out={}
for n,(title,line,tag,tags) in M.items():
    sc=json.load(open(B+f'l{n}_script.json'));T=titles(n);ch=[(0,'Intro')]
    for s,a,b in sc['scenes'][1:]:
        name='Recap' if s==sc['scenes'][-1][0] else tc(T.get(s,'Part'))
        if a-ch[-1][0]<9.5:
            if ch[-1][1]=='Intro': ch[-1]=(0,name)
            continue
        if ch[-1][1]==name: continue
        ch.append((a,name))
    desc=f"A simple, beginner-friendly lesson on {line}.\n\nLearn the full Rainbow Momentum Method step by step at TFL Trading Academy: {SITE}\n\nChapters\n"+'\n'.join(f'{fmt(a)} {nm}' for a,nm in ch)+f"\n\nNew Rainbow Momentum Method lesson every weekday at 7 PM ET. Subscribe so you don't miss one.\nTikTok: @TheFinancialLesson\n\nCharts are synthetic teaching examples, not real charts or trade signals. Educational content only. Not financial advice. Trading involves risk of loss.\n\n{tag} #daytrading #tradingforbeginners #thefinanciallesson".replace('#daytrading #daytrading','#daytrading')
    out[n]={'title':title,'desc':desc,'tags':tags}
json.dump(out,open('/home/claude/rmm/yt/meta_all.json','w'),indent=1)
print(out[2]['desc']);print(max(len(v['title']) for v in out.values()))
