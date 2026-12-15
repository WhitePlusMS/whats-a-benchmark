export const embodiedGroups = [
  {
    track: "embodied",
    id: "manipulation",
    name: "抓取与操作",
    description:
      "机械臂、夹爪或灵巧手的抓取、放置、装配、移动操作及真机数据协议",
    topics: [
      { id: "single-arm-general", name: "单臂与通用操作" },
      { id: "bimanual-dexterous", name: "双臂与灵巧操作" },
      { id: "mobile-manipulation", name: "移动操作与家庭场景" },
      { id: "real-world-datasets", name: "真机榜与基础数据协议" },
    ],
    glyph: "workflow",
    color: "#c88743",
  },
  {
    track: "embodied",
    id: "embodied-reasoning",
    name: "具身认知与规划",
    description: "结合环境感知进行空间理解、具身问答、可供性定位与高层任务规划",
    topics: [
      { id: "spatial-vqa", name: "空间理解与具身问答" },
      { id: "task-planning", name: "任务规划与决策" },
    ],
    glyph: "sigma",
    color: "#5575d7",
  },
  {
    track: "embodied",
    id: "navigation",
    name: "导航与移动",
    description: "在物理或仿真环境中完成定位、寻路、探索与主动目标追踪",
    topics: [],
    glyph: "grid",
    color: "#587d91",
  },
  {
    track: "embodied",
    id: "locomotion",
    name: "人形与全身运控",
    description: "面向人形与足式机器人的步态平衡、动作追踪与全身移动控制",
    topics: [],
    glyph: "workflow",
    color: "#9560bf",
  },
  {
    track: "embodied",
    id: "world-model",
    name: "具身世界模型",
    description: "评估动作条件视频/状态预测、物理规律一致性与闭环模拟能力",
    topics: [],
    glyph: "files",
    color: "#708847",
  },
] as const;

export const embodiedTopicIds = embodiedGroups.flatMap(group => group.topics.map(topic => topic.id));
export const topicsByGroup = new Map<string, readonly string[]>(
  embodiedGroups.map(group => [group.id, group.topics.map(topic => topic.id)]),
);
