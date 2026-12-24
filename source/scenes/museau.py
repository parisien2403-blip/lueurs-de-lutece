import numpy as np
Z0 = .775; ESP = None; LAS = 0
def museau(V):
    x, y, z = V.T; O = V.copy(); av = np.clip((-.05-y)/.10, 0, 1); av = av*av*(3-2*av)
    if ESP == 'renard': w = np.exp(-(np.abs(x)/.080)**2.4-((z-(Z0-.082))/.066)**2)*av; O[:, 1] -= .115*w; O[:, 0] *= 1-.20*w; O[:, 2] += .012*w; j = np.exp(-((np.abs(x)-.2)/.06)**2-((z-Z0+.10)/.06)**2); O[:, 0] += np.sign(x)*.018*j; O[:, 2] -= .02*j
    elif ESP == 'cochon': w = np.exp(-(np.abs(x)/.10)**2.6-((z-(Z0-.09))/.07)**2)*av; O[:, 1] -= .045*w; O[:, 0] *= 1+.05*np.exp(-((z-Z0+.09)/.09)**2)
    elif not LAS: w = np.exp(-(np.abs(x)/.092)**2.6-((z-(Z0-.082))/.072)**2)*av; O[:, 1] -= .105*w; O[:, 0] *= 1-.02*w; O[:, 2] -= .004*w
    else: w = np.exp(-(np.abs(x)/.105)**2.6-((z-(Z0-.085))/.078)**2)*av; O[:, 1] -= .125*w; O[:, 0] *= 1+.10*w; O[:, 2] -= .018*w; b_ = np.exp(-((np.abs(x)-.062)/.035)**2-((z-Z0+.135)/.045)**2)*av; O[:, 2] -= .060*b_; O[:, 1] -= .008*b_
    return O.astype('f4')
