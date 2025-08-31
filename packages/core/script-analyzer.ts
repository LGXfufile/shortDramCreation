import { Script, ScriptScene, EmotionType } from '@short-drama/types';

export interface ScriptAnalysisResult {
  scenes: ScriptScene[];
  mainCharacters: string[];
  emotions: EmotionType[];
  visualStyles: string[];
  suggestedGenres: string[];
  estimatedDuration: number;
  complexity: 'simple' | 'medium' | 'complex';
}

export class ScriptAnalyzer {
  /**
   * Analyze Chinese script and extract scenes, characters, emotions
   */
  static analyzeScript(scriptContent: string): ScriptAnalysisResult {
    const scenes = this.extractScenes(scriptContent);
    const mainCharacters = this.extractCharacters(scriptContent);
    const emotions = this.detectEmotions(scriptContent);
    const visualStyles = this.suggestVisualStyles(scriptContent);
    const suggestedGenres = this.detectGenres(scriptContent);
    const estimatedDuration = this.calculateDuration(scenes);
    const complexity = this.assessComplexity(scenes, mainCharacters);

    return {
      scenes,
      mainCharacters,
      emotions,
      visualStyles,
      suggestedGenres,
      estimatedDuration,
      complexity,
    };
  }

  private static extractScenes(content: string): ScriptScene[] {
    const scenes: ScriptScene[] = [];
    
    // Split by common scene markers in Chinese scripts
    const sceneMarkers = /(?:第[一二三四五六七八九十\d]+[场幕]|场景[一二三四五六七八九十\d]+|镜头[一二三四五六七八九十\d]+)/g;
    const sceneParts = content.split(sceneMarkers);
    
    sceneParts.forEach((part, index) => {
      if (part.trim()) {
        const sceneText = part.trim();
        const characters = this.extractSceneCharacters(sceneText);
        const emotion = this.detectSceneEmotion(sceneText);
        const visualStyle = this.detectSceneVisualStyle(sceneText);
        
        scenes.push({
          id: `scene-${index + 1}`,
          title: `场景 ${index + 1}`,
          description: sceneText.substring(0, 200) + (sceneText.length > 200 ? '...' : ''),
          characters,
          emotion,
          duration: this.estimateSceneDuration(sceneText),
          visualStyle,
          order: index + 1,
        });
      }
    });

    return scenes;
  }

  private static extractCharacters(content: string): string[] {
    const characterPattern = /([人物角色姓名]+[:：]\s*([^\\n]+))|([\\u4e00-\\u9fa5]{2,4}(?=[说道讲]))/g;
    const characters = new Set<string>();
    
    let match;
    while ((match = characterPattern.exec(content)) !== null) {
      if (match[2]) {
        characters.add(match[2].trim());
      } else if (match[3]) {
        characters.add(match[3].trim());
      }
    }

    // Common Chinese names and character types
    const commonPatterns = [
      /([\\u4e00-\\u9fa5]{2,3})[说道讲告诉问答回]/g,
      /(男主|女主|男配|女配|反派|Boss|助理|秘书)/g,
    ];

    commonPatterns.forEach(pattern => {
      let match;
      while ((match = pattern.exec(content)) !== null) {
        characters.add(match[1]);
      }
    });

    return Array.from(characters).slice(0, 8); // Limit to 8 main characters
  }

  private static extractSceneCharacters(sceneText: string): string[] {
    const characters = new Set<string>();
    const characterPattern = /([\\u4e00-\\u9fa5]{2,4})[:：]/g;
    
    let match;
    while ((match = characterPattern.exec(sceneText)) !== null) {
      characters.add(match[1]);
    }

    return Array.from(characters);
  }

  private static detectEmotions(content: string): EmotionType[] {
    const emotionKeywords = {
      joy: ['开心', '快乐', '兴奋', '愉快', '高兴', '欢乐', '笑', '幸福'],
      sadness: ['伤心', '难过', '痛苦', '忧伤', '悲伤', '哭', '流泪', '失落'],
      anger: ['愤怒', '生气', '愤恨', '暴怒', '恼火', '愠怒', '气愤'],
      fear: ['害怕', '恐惧', '担心', '恐怖', '紧张', '焦虑', '畏惧'],
      surprise: ['惊讶', '震惊', '意外', '吃惊', '惊奇', '出乎意料'],
      neutral: ['平静', '冷静', '淡定', '沉着', '镇定'],
    };

    const emotions = new Set<EmotionType>();
    
    Object.entries(emotionKeywords).forEach(([emotion, keywords]) => {
      if (keywords.some(keyword => content.includes(keyword))) {
        emotions.add(emotion as EmotionType);
      }
    });

    return Array.from(emotions);
  }

  private static detectSceneEmotion(sceneText: string): EmotionType {
    const emotionScores = {
      joy: 0, sadness: 0, anger: 0, fear: 0, surprise: 0, neutral: 0
    };

    const emotionKeywords = {
      joy: ['开心', '快乐', '兴奋', '愉快', '高兴', '欢乐', '笑', '幸福'],
      sadness: ['伤心', '难过', '痛苦', '忧伤', '悲伤', '哭', '流泪', '失落'],
      anger: ['愤怒', '生气', '愤恨', '暴怒', '恼火', '愠怒', '气愤'],
      fear: ['害怕', '恐惧', '担心', '恐怖', '紧张', '焦虑', '畏惧'],
      surprise: ['惊讶', '震惊', '意外', '吃惊', '惊奇', '出乎意料'],
      neutral: ['平静', '冷静', '淡定', '沉着', '镇定'],
    };

    Object.entries(emotionKeywords).forEach(([emotion, keywords]) => {
      keywords.forEach(keyword => {
        const matches = (sceneText.match(new RegExp(keyword, 'g')) || []).length;
        emotionScores[emotion as EmotionType] += matches;
      });
    });

    const dominantEmotion = Object.entries(emotionScores).reduce((max, current) => 
      current[1] > max[1] ? current : max
    )[0] as EmotionType;

    return dominantEmotion;
  }

  private static suggestVisualStyles(content: string): string[] {
    const styleKeywords = {
      'cinematic': ['电影', '大片', '史诗', '宏大', '壮观'],
      'romantic': ['浪漫', '温馨', '甜蜜', '柔美', '唯美'],
      'dramatic': ['戏剧性', '紧张', '冲突', '对抗', '激烈'],
      'comedic': ['幽默', '搞笑', '轻松', '欢乐', '滑稽'],
      'modern': ['现代', '都市', '时尚', '科技', '简约'],
      'traditional': ['古风', '传统', '古典', '复古', '民族'],
    };

    const styles: string[] = [];
    Object.entries(styleKeywords).forEach(([style, keywords]) => {
      if (keywords.some(keyword => content.includes(keyword))) {
        styles.push(style);
      }
    });

    return styles.length > 0 ? styles : ['cinematic'];
  }

  private static detectSceneVisualStyle(sceneText: string): string {
    const styleKeywords = {
      'cinematic': ['电影', '大片', '史诗', '宏大', '壮观'],
      'romantic': ['浪漫', '温馨', '甜蜜', '柔美', '唯美'],
      'dramatic': ['戏剧性', '紧张', '冲突', '对抗', '激烈'],
      'comedic': ['幽默', '搞笑', '轻松', '欢乐', '滑稽'],
      'modern': ['现代', '都市', '时尚', '科技', '简约'],
      'traditional': ['古风', '传统', '古典', '复古', '民族'],
    };

    for (const [style, keywords] of Object.entries(styleKeywords)) {
      if (keywords.some(keyword => sceneText.includes(keyword))) {
        return style;
      }
    }

    return 'cinematic';
  }

  private static detectGenres(content: string): string[] {
    const genreKeywords = {
      'romance': ['爱情', '恋爱', '浪漫', '情侣', '结婚', '约会'],
      'comedy': ['喜剧', '搞笑', '幽默', '轻松', '欢乐'],
      'drama': ['剧情', '情感', '家庭', '人生', '成长'],
      'action': ['动作', '打斗', '追逐', '冒险', '英雄'],
      'thriller': ['悬疑', '惊悚', '推理', '犯罪', '神秘'],
      'fantasy': ['奇幻', '魔法', '穿越', '仙侠', '神话'],
      'business': ['商战', '职场', '创业', '公司', '商业'],
    };

    const genres: string[] = [];
    Object.entries(genreKeywords).forEach(([genre, keywords]) => {
      if (keywords.some(keyword => content.includes(keyword))) {
        genres.push(genre);
      }
    });

    return genres.length > 0 ? genres : ['drama'];
  }

  private static calculateDuration(scenes: ScriptScene[]): number {
    return scenes.reduce((total, scene) => total + scene.duration, 0);
  }

  private static estimateSceneDuration(sceneText: string): number {
    // Estimate based on text length and content type
    const baseTime = Math.max(3, Math.min(30, sceneText.length / 50)); // 3-30 seconds based on length
    
    // Adjust for dialogue vs action
    const dialogueCount = (sceneText.match(/[：:]/g) || []).length;
    const actionCount = (sceneText.match(/(跑|走|飞|跳|打|踢|拥抱|亲吻)/g) || []).length;
    
    const adjustedTime = baseTime + (dialogueCount * 2) + (actionCount * 1.5);
    
    return Math.round(adjustedTime);
  }

  private static assessComplexity(scenes: ScriptScene[], characters: string[]): 'simple' | 'medium' | 'complex' {
    const sceneCount = scenes.length;
    const characterCount = characters.length;
    const avgSceneDuration = scenes.reduce((sum, scene) => sum + scene.duration, 0) / scenes.length;
    
    if (sceneCount <= 3 && characterCount <= 2 && avgSceneDuration <= 10) {
      return 'simple';
    } else if (sceneCount <= 6 && characterCount <= 4 && avgSceneDuration <= 20) {
      return 'medium';
    } else {
      return 'complex';
    }
  }
}