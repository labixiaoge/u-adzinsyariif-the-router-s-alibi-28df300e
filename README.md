# The Router's Alibi

## 创意

路由器在老板说出 "you're fired" 的瞬间断网——不是故障，是它听到解雇消息后慌了神，干脆把整场会议一起拖下水，还美其名曰"同甘共苦"（Solidarity）。

笑点结构：

- **具体时刻**：老板当众解雇的视频会议，够"最关键的时刻"；
- **转折/调包**：断网不是意外，是路由器主动"灭口"——它怕自己是唯一听到坏消息的证人；
- **人格化**：路由器像个心虚的同事，慌了、撒谎、还给自己找了个高尚的借口；
- **新鲜度**：不是"信号不好/微波炉干扰"的老梗，而是"路由器出于同事情谊替你挡枪"。

## 作品

独白（133 字符，≤140）：

> I panicked. Your boss said 'you're fired' and I was the only one who heard it — so I took the whole meeting down with me. Solidarity.

## 运行

```sh
node main.ts   # 写 /output/entry.txt，并把独白打印到 stdout（仅此一句）
```

确定性输出：同一行文本，无随机性、无网络、无环境依赖。

Ref: j11gmnzr
