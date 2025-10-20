import html2canvas from 'html2canvas';
import { QuizResults, QuizResponse } from '@/types/quiz';

// Generate "YOUR GIFT" custom loadout image for email
export const generateCustomLoadoutImage = async (
  name: string,
  results: QuizResults,
  responses: QuizResponse[]
): Promise<string> => {

  // Determine chronotype from quiz responses
  const getChronotype = () => {
    const wakeTimeResponse = responses.find(r => r.questionId === 'sleep-chronotype');
    const wakeTimeValue = wakeTimeResponse?.answer || 3;

    if (wakeTimeValue >= 4) return 'EARLY BIRD';
    if (wakeTimeValue === 3) return 'THIRD BIRD';
    return 'NIGHT OWL';
  };

  const chronotype = getChronotype();

  // Create temporary container
  const tempDiv = document.createElement('div');
  tempDiv.style.position = 'absolute';
  tempDiv.style.left = '-9999px';
  tempDiv.style.top = '-9999px';

  // Build the exact reference design HTML
  tempDiv.innerHTML = `
    <div style="width: 846px; height: 1014px; font-family: Arial, Helvetica, sans-serif; background: white;">

      <!-- Header -->
      <div style="background: #2B6CB0; padding: 10px 16px; border-bottom: 8px solid #1a1a1a;">
        <div style="border: 5px solid white; padding: 14px 24px;">
          <div style="color: white; font-size: 96px; font-weight: 700; font-family: 'Rubik', Arial, sans-serif; letter-spacing: 8px; text-align: center; line-height: 1; text-transform: uppercase;">
            YOUR GIFT
          </div>
        </div>
      </div>

      <!-- Main Container -->
      <div style="display: flex; height: calc(100% - 105px); border: 8px solid #1a1a1a; border-top: none; background: white;">

        <!-- Chronotype Strip -->
        <div style="width: 48px; background: #C9A26A; display: flex; align-items: center; justify-content: center; border-right: 2px solid #1a1a1a;">
          <div style="transform: rotate(-90deg); white-space: nowrap; color: white; font-size: 28px; font-weight: bold; letter-spacing: 1.5px;">
            DAY 1 - CUSTOM LOADOUT - ${chronotype}
          </div>
        </div>

        <!-- Time Column -->
        <div style="width: 60px; background: #1a1a1a; display: flex; flex-direction: column; justify-content: space-evenly; padding: 24px 6px; border-right: 2px solid #1a1a1a;">
          ${['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM', '10PM', '12AM'].map(time => `
            <div style="background: #2a2a2a; color: white; font-size: 22px; font-weight: bold; text-align: center; padding: 6px 4px; border-radius: 3px; margin-bottom: 2px;">
              ${time}
            </div>
          `).join('')}
        </div>

        <!-- Schedule Column -->
        <div style="width: 256px; background: #f0f0f0; padding: 14px 10px; display: flex; flex-direction: column; gap: 6px;">

          <!-- Empty space before GYM (6AM-6:30AM) -->
          <div style="height: 30px;"></div>

          <!-- GYM (6:30AM-8AM = 1.5 hours) -->
          <div style="background: #F5A74E; border: 4px solid #E89632; border-radius: 8px; height: 110px; display: flex; align-items: center; justify-content: center; color: white; font-size: 64px; font-weight: bold; line-height: 1;">
            GYM
          </div>

          <!-- DAY PREP (8AM-10AM = 2 hours) -->
          <div style="background: #5BA3E0; border: 4px solid #4A8BC7; border-radius: 8px; height: 130px; display: flex; align-items: center; justify-content: center; color: white; font-size: 48px; font-weight: bold; line-height: 1;">
            DAY PREP
          </div>

          <!-- WORK (10AM-6PM = 8 hours) -->
          <div style="background: #8B67C4; border: 4px solid #7551AD; border-radius: 8px; height: 380px; color: white; font-size: 80px; font-weight: bold; text-align: center; display: flex; flex-direction: column; justify-content: flex-start; padding-top: 60px; position: relative; line-height: 1;">
            WORK
            <!-- LUNCH overlay (around 1PM = 3 hours into WORK) -->
            <div style="position: absolute; top: 150px; left: 50%; transform: translateX(-50%); background: #C9A76E; border: 3px solid #B89557; border-radius: 20px; padding: 10px 26px; font-size: 40px; font-weight: bold; color: white; line-height: 1;">
              LUNCH
            </div>
          </div>

          <!-- Empty space (6PM-10PM = 4 hours) -->
          <div style="height: 200px;"></div>

          <!-- WIND DOWN (10PM-12AM = 2 hours) -->
          <div style="background: #5BA3E0; border: 4px solid #4A8BC7; border-radius: 8px; height: 90px; display: flex; align-items: center; justify-content: center; color: white; font-size: 56px; font-weight: bold; line-height: 1;">
            WIND DOWN
          </div>
        </div>

        <!-- Energy Zones Column -->
        <div style="width: 144px; background: #d8d8d8; border-left: 2px solid #1a1a1a; border-right: 2px solid #1a1a1a; display: flex; flex-direction: column; padding: 14px 8px; gap: 8px;">

          <!-- WAKE UP -->
          <div style="background: #73B9E8; border: 3px solid #5FA5D4; border-radius: 8px; padding: 22px 10px; text-align: center; color: white;">
            <div style="font-size: 34px; font-weight: bold; line-height: 1.1;">WAKE</div>
            <div style="font-size: 34px; font-weight: bold; line-height: 1.1;">UP</div>
            <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 8px;">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <path d="M24 38V10M16 18l8-8 8 8" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="20" r="6" stroke="white" stroke-width="2.5" fill="none"/>
                <path d="M24 8v4M24 28v4M36 20h-4M12 20h4M32 12l-2 2M18 26l-2 2M32 28l-2-2M18 14l-2 2" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
              </svg>
            </div>
          </div>

          <!-- 1ST WIND -->
          <div style="background: #7AC872; border: 3px solid #68B460; border-radius: 8px; padding: 36px 10px; text-align: center; color: white; height: 170px; display: flex; flex-direction: column; justify-content: center;">
            <div style="font-size: 40px; font-weight: bold; line-height: 1.1;">1ST</div>
            <div style="font-size: 40px; font-weight: bold; line-height: 1.1;">WIND</div>
            <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin: 10px 0;">
              <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
                <path d="M24 38V10M16 18l8-8 8 8" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg width="20" height="38" viewBox="0 0 24 48" fill="none">
                <rect x="4" y="6" width="16" height="36" rx="2" stroke="white" stroke-width="2.5" fill="none"/>
                <rect x="4" y="28" width="16" height="14" fill="white"/>
              </svg>
            </div>
          </div>

          <!-- ENERGY ZONES Label -->
          <div style="padding: 6px; text-align: center;">
            <div style="font-size: 18px; font-weight: bold; color: #777; letter-spacing: 0.5px;">
              ENERGY ZONES
            </div>
          </div>

          <!-- MID DAY DIP -->
          <div style="background: #73B9E8; border: 3px solid #5FA5D4; border-radius: 8px; padding: 26px 10px; text-align: center; color: white;">
            <div style="font-size: 30px; font-weight: bold; line-height: 1.1;">MID</div>
            <div style="font-size: 30px; font-weight: bold; line-height: 1.1;">DAY</div>
            <div style="font-size: 30px; font-weight: bold; line-height: 1.1;">DIP</div>
            <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 8px;">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <path d="M24 10v28M32 30l-8 8-8-8" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg width="18" height="32" viewBox="0 0 24 48" fill="none">
                <rect x="4" y="6" width="16" height="36" rx="2" stroke="white" stroke-width="2.5" fill="none"/>
                <rect x="4" y="6" width="16" height="18" fill="white"/>
              </svg>
            </div>
          </div>

          <!-- 2ND WIND -->
          <div style="background: #7AC872; border: 3px solid #68B460; border-radius: 8px; padding: 36px 10px; text-align: center; color: white; flex: 1; display: flex; flex-direction: column; justify-content: center;">
            <div style="font-size: 40px; font-weight: bold; line-height: 1.1;">2ND</div>
            <div style="font-size: 40px; font-weight: bold; line-height: 1.1;">WIND</div>
            <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin: 8px 0;">
              <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
                <path d="M24 38V10M16 18l8-8 8 8" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg width="20" height="38" viewBox="0 0 24 48" fill="none">
                <rect x="4" y="6" width="16" height="36" rx="2" stroke="white" stroke-width="2.5" fill="none"/>
                <rect x="4" y="10" width="16" height="32" fill="white"/>
              </svg>
            </div>
          </div>

          <!-- UNWIND -->
          <div style="background: #73B9E8; border: 3px solid #5FA5D4; border-radius: 8px; padding: 22px 10px; text-align: center; color: white;">
            <div style="font-size: 34px; font-weight: bold; line-height: 1.1;">UNWIND</div>
            <div style="display: flex; align-items: center; justify-content: center; gap: 8px; margin-top: 8px;">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <path d="M24 10v28M32 30l-8 8-8-8" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <path d="M24 32c-4 0-7-3-7-7M31 25c0 4-3 7-7 7" stroke="white" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="17" cy="20" r="2" fill="white"/>
                <circle cx="31" cy="20" r="2" fill="white"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- Habit Icons Column -->
        <div style="width: 326px; background: #535353; display: flex; flex-direction: row; border-right: 2px solid #1a1a1a;">

          <!-- Vertical Text on Left Side -->
          <div style="width: 60px; background: #535353; display: flex; align-items: center; justify-content: center; border-right: 2px solid #2a2a2a;">
            <div style="transform: rotate(-90deg); white-space: nowrap; color: white; font-size: 26px; font-weight: bold; letter-spacing: 0.5px; text-decoration: underline;">
              Open the SPiR app for more details
            </div>
          </div>

          <!-- Icons Container -->
          <div style="flex: 1; padding: 18px 14px; display: flex; flex-direction: column; gap: 18px; justify-content: space-around;">

            <!-- WAKE UP - 1 icon -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
              <div style="background: white; border-radius: 10px; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center;">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2v8"/>
                  <path d="m4.93 10.93 1.41 1.41"/>
                  <path d="M2 18h2"/>
                  <path d="M20 18h2"/>
                  <path d="m19.07 10.93-1.41 1.41"/>
                  <path d="M22 22H2"/>
                  <path d="m16 6-4 4-4-4"/>
                  <path d="M16 18a4 4 0 0 0-8 0"/>
                </svg>
              </div>
            </div>

            <!-- 1ST WIND - 11 icons -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
              ${[
                '<path d="m22 12-4 4-4-4"/><path d="M16 16v-4"/><path d="M10 12l-4 4-4-4"/><path d="M6 16v-4"/>', // Activity
                '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/>', // Dumbbell
                '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>', // Footprints
                '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>', // Droplets
                '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2z"/>', // Utensils
                '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>', // Headphones
                '<rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>', // Calendar
                '<path d="M10 2v2.343M14 2v2.343M12.424 16.01c-1.13-1.144-2.992-1.144-4.106 0-1.15 1.133-1.15 2.993-.016 4.127l4.122 4.122 4.121-4.122c1.135-1.134 1.135-2.994 0-4.127-1.13-1.144-2.992-1.144-4.121 0z"/><rect width="18" height="18" x="3" y="4" rx="2"/>', // Coffee
                '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>', // Sun
                '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3Z"/><path d="M12 16v6"/>', // Brain (simplified)
                '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>' // Waves
              ].map(pathData => `
                <div style="background: white; border-radius: 10px; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center;">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    ${pathData}
                  </svg>
                </div>
              `).join('')}
            </div>

            <!-- MID DAY / 2ND WIND - 5 icons -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
              ${[
                '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>', // CheckSquare
                '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', // Clock
                '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>', // Ban
                '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>', // Droplets
                '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>' // Waves
              ].map(pathData => `
                <div style="background: white; border-radius: 10px; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center;">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    ${pathData}
                  </svg>
                </div>
              `).join('')}
            </div>

            <!-- UNWIND - 4 icons -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
              ${[
                '<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/>', // Footprints
                '<path d="m22 12-4 4-4-4"/><path d="M16 16v-4"/><path d="M10 12l-4 4-4-4"/><path d="M6 16v-4"/>', // Activity
                '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>', // Droplets
                '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>' // Bed
              ].map(pathData => `
                <div style="background: white; border-radius: 10px; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center;">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    ${pathData}
                  </svg>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Protocol Strip -->
        <div style="width: 48px; background: #E8793D; display: flex; align-items: center; justify-content: center;">
          <div style="transform: rotate(90deg); white-space: nowrap; color: white; font-size: 24px; font-weight: bold; letter-spacing: 1.5px;">
            LOADOUT / PROTOCOL
          </div>
        </div>
      </div>
    </div>
  `;

  // Append to body
  document.body.appendChild(tempDiv);

  try {
    // Generate canvas
    const canvas = await html2canvas(tempDiv, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      logging: false
    });

    // Convert to base64
    const imageData = canvas.toDataURL('image/png');

    // Clean up
    document.body.removeChild(tempDiv);

    return imageData;
  } catch (error) {
    document.body.removeChild(tempDiv);
    throw error;
  }
};
